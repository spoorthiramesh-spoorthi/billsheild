import React from 'react';
import { HospitalBill, UserSettings } from '../types/audit';
import { formatCurrency } from '../utils/formatters';

interface EditableBillFormProps {
  bill: HospitalBill;
  settings: UserSettings;
  onChange: (updated: HospitalBill) => void;
}

const inputClass =
  'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100';
const labelClass = 'block text-xs font-medium text-slate-600 dark:text-slate-400';

export const EditableBillForm: React.FC<EditableBillFormProps> = ({
  bill,
  settings,
  onChange,
}) => {
  const updatePatient = (field: keyof HospitalBill['patient'], value: string) => {
    onChange({
      ...bill,
      patient: { ...bill.patient, [field]: value },
    });
  };

  const updateHospital = (field: keyof HospitalBill['hospital'], value: string) => {
    onChange({
      ...bill,
      hospital: { ...bill.hospital, [field]: value },
    });
  };

  const updateAdmission = (field: keyof HospitalBill['admission'], value: string | boolean) => {
    onChange({
      ...bill,
      admission: { ...bill.admission, [field]: value },
    });
  };

  const updateSummary = (field: keyof HospitalBill['summary'], value: string) => {
    const parsed = parseFloat(value);
    onChange({
      ...bill,
      summary: {
        ...bill.summary,
        [field]: Number.isFinite(parsed) ? parsed : 0,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Patient Details */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Patient Details
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="patient-name" className={labelClass}>
                Patient Name
              </label>
              <input
                id="patient-name"
                type="text"
                value={bill.patient.name}
                onChange={(e) => updatePatient('name', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="patient-id" className={labelClass}>
                Patient ID / UHID
              </label>
              <input
                id="patient-id"
                type="text"
                value={bill.patient.patientId}
                onChange={(e) => updatePatient('patientId', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="patient-age" className={labelClass}>
                  Age
                </label>
                <input
                  id="patient-age"
                  type="text"
                  value={bill.patient.age}
                  onChange={(e) => updatePatient('age', e.target.value)}
                  className={`${inputClass} tabular-nums`}
                />
              </div>
              <div>
                <label htmlFor="patient-gender" className={labelClass}>
                  Gender
                </label>
                <select
                  id="patient-gender"
                  value={bill.patient.gender}
                  onChange={(e) => updatePatient('gender', e.target.value)}
                  className={inputClass}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="admission-date" className={labelClass}>
                Admission Date
              </label>
              <input
                id="admission-date"
                type="date"
                value={bill.patient.admissionDate}
                onChange={(e) => updatePatient('admissionDate', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </div>
            <div>
              <label htmlFor="discharge-date" className={labelClass}>
                Discharge Date
              </label>
              <input
                id="discharge-date"
                type="date"
                value={bill.patient.dischargeDate}
                onChange={(e) => updatePatient('dischargeDate', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </div>
          </div>
        </section>

        {/* Hospital Details */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Hospital Details
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="hospital-name" className={labelClass}>
                Hospital Name
              </label>
              <input
                id="hospital-name"
                type="text"
                value={bill.hospital.name}
                onChange={(e) => updateHospital('name', e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="hospital-address" className={labelClass}>
                Address
              </label>
              <input
                id="hospital-address"
                type="text"
                value={bill.hospital.address}
                onChange={(e) => updateHospital('address', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="bill-number" className={labelClass}>
                Bill Number
              </label>
              <input
                id="bill-number"
                type="text"
                value={bill.hospital.billNumber}
                onChange={(e) => updateHospital('billNumber', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </div>
            <div>
              <label htmlFor="bill-date" className={labelClass}>
                Bill Date
              </label>
              <input
                id="bill-date"
                type="date"
                value={bill.hospital.billDate}
                onChange={(e) => updateHospital('billDate', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="gst-number" className={labelClass}>
                GST / Tax Identifier (if present)
              </label>
              <input
                id="gst-number"
                type="text"
                value={bill.hospital.gstNumber}
                onChange={(e) => updateHospital('gstNumber', e.target.value)}
                placeholder="Optional"
                className={`${inputClass} font-mono`}
              />
            </div>
          </div>
        </section>

        {/* Treatment Details */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Treatment &amp; Coverage Details
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="department" className={labelClass}>
                Department
              </label>
              <input
                id="department"
                type="text"
                value={bill.admission.department}
                onChange={(e) => updateAdmission('department', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="doctor" className={labelClass}>
                Attending Doctor
              </label>
              <input
                id="doctor"
                type="text"
                value={bill.admission.doctor}
                onChange={(e) => updateAdmission('doctor', e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="diagnosis" className={labelClass}>
                Diagnosis or Procedure
              </label>
              <input
                id="diagnosis"
                type="text"
                value={bill.admission.diagnosisOrProcedure}
                onChange={(e) => updateAdmission('diagnosisOrProcedure', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="insurance-provider" className={labelClass}>
                Insurance Provider
              </label>
              <input
                id="insurance-provider"
                type="text"
                value={bill.admission.insuranceProvider}
                onChange={(e) => updateAdmission('insuranceProvider', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="policy-number" className={labelClass}>
                Policy or Claim Number
              </label>
              <input
                id="policy-number"
                type="text"
                value={bill.admission.policyOrClaimNumber}
                onChange={(e) => updateAdmission('policyOrClaimNumber', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(bill.admission.isPackageCase)}
                  onChange={(e) => updateAdmission('isPackageCase', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-sky-700"
                />
                <span>Billed under a fixed treatment/surgical package</span>
              </label>
            </div>
          </div>
        </section>

        {/* Billing Summary */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Billing Summary ({settings.currency})
            </h2>
            <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
              Line Items Sum: {formatCurrency(bill.lineItems.reduce((s, i) => s + i.lineTotal, 0), settings.currency)}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="gross-amount" className={labelClass}>
                Gross Amount
              </label>
              <input
                id="gross-amount"
                type="number"
                step="0.01"
                value={bill.summary.grossAmount}
                onChange={(e) => updateSummary('grossAmount', e.target.value)}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>
            <div>
              <label htmlFor="discount-amount" className={labelClass}>
                Hospital Discount
              </label>
              <input
                id="discount-amount"
                type="number"
                step="0.01"
                value={bill.summary.discount}
                onChange={(e) => updateSummary('discount', e.target.value)}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>
            <div>
              <label htmlFor="insurance-contribution" className={labelClass}>
                Insurance Contribution
              </label>
              <input
                id="insurance-contribution"
                type="number"
                step="0.01"
                value={bill.summary.insuranceContribution}
                onChange={(e) => updateSummary('insuranceContribution', e.target.value)}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>
            <div>
              <label htmlFor="advance-paid" className={labelClass}>
                Advance Paid
              </label>
              <input
                id="advance-paid"
                type="number"
                step="0.01"
                value={bill.summary.advancePaid}
                onChange={(e) => updateSummary('advancePaid', e.target.value)}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="patient-payable" className={labelClass}>
                Stated Patient Payable Amount
              </label>
              <input
                id="patient-payable"
                type="number"
                step="0.01"
                value={bill.summary.patientPayable}
                onChange={(e) => updateSummary('patientPayable', e.target.value)}
                className={`${inputClass} font-mono font-semibold tabular-nums`}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
