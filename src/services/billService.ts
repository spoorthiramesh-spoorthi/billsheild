import { createDemoBill } from '../data/demoBill';
import {
  AuditFinding,
  AuditReport,
  BillLineItem,
  ClarificationLetter,
  HospitalBill,
  UserSettings,
} from '../types/audit';
import { formatCurrency, formatDate, roundCurrency, sanitizeText } from '../utils/formatters';
import { runDeterministicAudit } from './auditEngine';

export interface ExtractionValidationResult {
  isValid: boolean;
  warnings: string[];
  errors: string[];
}

export async function extractBillData(
  file: File,
  onProgress?: (stepIndex: number, percent: number) => void
): Promise<HospitalBill> {
  // Simulated local OCR extraction pipeline for prototype.
  // Never transmits patient files externally and never logs patient data.
  const stages = [
    { step: 0, pct: 18, delay: 280 },
    { step: 1, pct: 36, delay: 340 },
    { step: 2, pct: 58, delay: 420 },
  ];

  for (const stage of stages) {
    onProgress?.(stage.step, stage.pct);
    await new Promise((r) => setTimeout(r, stage.delay));
  }

  // Generate a realistic structured bill derived from our sample template,
  // preserving the uploaded file metadata cleanly.
  const base = createDemoBill();
  const cleanName = sanitizeText(file.name) || 'Uploaded_Hospital_Bill';

  return {
    ...base,
    id: `BILL-${Date.now()}`,
    fileName: cleanName,
    fileSizeBytes: file.size,
    fileType: file.type || 'application/pdf',
    uploadedAt: new Date().toISOString(),
    isDemo: false,
    extractionConfidence: 91,
    patient: {
      ...base.patient,
      name: 'Sample Extracted Patient (Review & Edit)',
      patientId: 'UHID-REV-10482',
    },
    hospital: {
      ...base.hospital,
      name: 'Sample Extracted Facility (Verify Name)',
      billNumber: `BILL-${String(Date.now()).slice(-6)}`,
    },
  };
}

export function normalizeBillData(raw: HospitalBill): HospitalBill {
  const normalizedItems: BillLineItem[] = raw.lineItems.map((item, idx) => ({
    ...item,
    id: item.id || `LI-${String(idx + 1).padStart(3, '0')}`,
    description: sanitizeText(item.description),
    code: sanitizeText(item.code),
    quantity: Number.isFinite(Number(item.quantity)) ? Math.max(0, Number(item.quantity)) : 0,
    unitPrice: roundCurrency(Number(item.unitPrice) || 0),
    tax: roundCurrency(Number(item.tax) || 0),
    discount: roundCurrency(Number(item.discount) || 0),
    lineTotal: roundCurrency(Number(item.lineTotal) || 0),
    extractionConfidence: Math.min(100, Math.max(0, Math.round(Number(item.extractionConfidence) || 85))),
    sourcePage: Math.max(1, Math.round(Number(item.sourcePage) || 1)),
  }));

  return {
    ...raw,
    patient: {
      ...raw.patient,
      name: sanitizeText(raw.patient.name),
      patientId: sanitizeText(raw.patient.patientId),
      gender: sanitizeText(raw.patient.gender),
    },
    hospital: {
      ...raw.hospital,
      name: sanitizeText(raw.hospital.name),
      address: sanitizeText(raw.hospital.address),
      billNumber: sanitizeText(raw.hospital.billNumber),
      gstNumber: sanitizeText(raw.hospital.gstNumber),
    },
    admission: {
      ...raw.admission,
      department: sanitizeText(raw.admission.department),
      doctor: sanitizeText(raw.admission.doctor),
      diagnosisOrProcedure: sanitizeText(raw.admission.diagnosisOrProcedure),
      insuranceProvider: sanitizeText(raw.admission.insuranceProvider),
      policyOrClaimNumber: sanitizeText(raw.admission.policyOrClaimNumber),
    },
    summary: {
      grossAmount: roundCurrency(Number(raw.summary.grossAmount) || 0),
      discount: roundCurrency(Number(raw.summary.discount) || 0),
      insuranceContribution: roundCurrency(Number(raw.summary.insuranceContribution) || 0),
      advancePaid: roundCurrency(Number(raw.summary.advancePaid) || 0),
      patientPayable: roundCurrency(Number(raw.summary.patientPayable) || 0),
    },
    lineItems: normalizedItems,
  };
}

export function validateExtractedData(bill: HospitalBill): ExtractionValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!bill.hospital.name.trim()) {
    errors.push('Hospital name is required before running the audit.');
  }
  if (!bill.patient.admissionDate || !bill.patient.dischargeDate) {
    errors.push('Admission date and discharge date are required for date-consistency checks.');
  } else if (bill.patient.dischargeDate < bill.patient.admissionDate) {
    errors.push('Discharge date cannot be earlier than admission date.');
  }
  if (bill.lineItems.length === 0) {
    errors.push('At least one itemized charge row is required to run an audit.');
  }

  const lowConfidenceRows = bill.lineItems.filter((item) => item.extractionConfidence < 85);
  if (lowConfidenceRows.length > 0) {
    warnings.push(
      `${lowConfidenceRows.length} line item(s) have extraction confidence below 85%. Please verify quantities and amounts against your document.`
    );
  }

  return {
    isValid: errors.length === 0,
    warnings,
    errors,
  };
}

export async function runAuditRules(
  bill: HospitalBill,
  settings: UserSettings,
  onProgress?: (stepIndex: number, percent: number) => void
): Promise<AuditReport> {
  if (onProgress) {
    onProgress(3, 72);
    await new Promise((r) => setTimeout(r, 280));
    onProgress(4, 88);
    await new Promise((r) => setTimeout(r, 300));
    onProgress(5, 100);
    await new Promise((r) => setTimeout(r, 220));
  }

  const normalized = normalizeBillData(bill);
  const { findings, metrics } = runDeterministicAudit(normalized, settings);

  return {
    id: `RPT-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`,
    billId: normalized.id,
    title: `${normalized.hospital.name} — Forensic Review`,
    generatedAt: new Date().toISOString(),
    bill: normalized,
    findings,
    metrics,
    hideSensitiveInfo: settings.hideSensitiveByDefault,
  };
}

export function explainFinding(finding: AuditFinding, bill: HospitalBill, settings: UserSettings): string {
  const affectedLines = bill.lineItems.filter((li) => finding.affectedItemIds.includes(li.id));
  const lineSummary =
    affectedLines.length > 0
      ? affectedLines
          .map(
            (li) =>
              `- ${li.date} | ${li.description} (Qty ${li.quantity} × ${formatCurrency(li.unitPrice, settings.currency)} = ${formatCurrency(li.lineTotal, settings.currency)})`
          )
          .join('\n')
      : 'Summary-level reconciliation check.';

  return `${finding.title}\n\n${finding.description}\n\nAffected Items:\n${lineSummary}\n\nFormula: ${finding.calculation.formula}\nContext: ${finding.calculation.contextNote}`;
}

export function generateClarificationLetter(
  report: AuditReport,
  selectedFindingIds: string[],
  senderName: string,
  senderContact: string,
  settings: UserSettings
): ClarificationLetter {
  const { bill, findings } = report;
  const chosen = findings.filter((f) => selectedFindingIds.includes(f.id));
  const todayFormatted = formatDate(new Date().toISOString().slice(0, 10), settings.dateFormat);
  const billDateFormatted = formatDate(bill.hospital.billDate, settings.dateFormat);
  const admFormatted = formatDate(bill.patient.admissionDate, settings.dateFormat);
  const disFormatted = formatDate(bill.patient.dischargeDate, settings.dateFormat);

  const findingsBulletBlock =
    chosen.length > 0
      ? chosen
          .map((f, index) => {
            const qText = f.questionsToAsk[0]
              ? `\n   Clarification requested: ${f.questionsToAsk[0]}`
              : '';
            return `${index + 1}. ${f.title} (Rule ${f.ruleId.replace('RULE_', '')} — Amount requiring review: ${formatCurrency(f.questionableAmount, settings.currency)})\n   Observation: ${f.description}${qText}`;
          })
          .join('\n\n')
      : '1. General itemized bill reconciliation and supporting voucher verification.';

  const safeSenderName = senderName.trim() || '[Your Full Name / Authorized Representative]';
  const safeSenderContact = senderContact.trim() || '[Your Phone Number / Email Address]';

  const body = `Date: ${todayFormatted}

To,
The Billing Department & Medical Records Officer
${bill.hospital.name}
${bill.hospital.address}

Subject: Request for Itemized Clarification on Inpatient Bill No. ${bill.hospital.billNumber} (Bill Date: ${billDateFormatted})

Dear Billing Team,

I am writing to respectfully request a line-by-line billing clarification regarding inpatient bill ${bill.hospital.billNumber}, issued on ${billDateFormatted} for admission period ${admFormatted} to ${disFormatted} (Patient Reference: ${report.hideSensitiveInfo ? 'UHID-•••• (Masked)' : bill.patient.patientId}, Claim/Policy Ref: ${report.hideSensitiveInfo ? '•••• (Masked)' : bill.admission.policyOrClaimNumber || 'N/A'}).

Please note that this request is made purely for transparent verification and reconciliation of charges, and is not an allegation of misconduct. Upon reviewing the itemized statement, the following items appear to require clarification or supporting documentation:

${findingsBulletBlock}

To help me reconcile this bill (and coordinate accurately with the health insurance provider, if applicable), could you kindly provide:
1. Written itemized explanations for each point listed above, including signed package inclusion/exclusion terms if applicable.
2. Supporting requisition slips, nursing administration charts, or diagnostic timestamps where dates or quantities appear duplicated or post-discharge.
3. A revised itemized bill and settlement statement should any adjustment be warranted after your internal verification.

Thank you for your time and assistance in reviewing these items. I would appreciate a written response or revised statement at your earliest convenience.

Sincerely,

${safeSenderName}
${safeSenderContact}
Authorized Representative / Policyholder`;

  return {
    id: `LTR-${Date.now()}`,
    reportId: report.id,
    recipientHospital: bill.hospital.name,
    recipientAddress: bill.hospital.address,
    billNumber: bill.hospital.billNumber,
    billDate: bill.hospital.billDate,
    subject: `Request for Itemized Clarification — Bill No. ${bill.hospital.billNumber}`,
    body,
    selectedFindingIds: chosen.map((c) => c.id),
    senderName: safeSenderName,
    senderContact: safeSenderContact,
    updatedAt: new Date().toISOString(),
  };
}
