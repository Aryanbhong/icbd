
import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Upload,
  CheckCircle2,
  FileText,
  AlertCircle,
  ArrowLeft,
  ShieldCheck,
  X,
  Copy,
  Check,
  Building2,
  CreditCard,
  Hash,
  MapPin,
} from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Map registration categories to the available proof dropdown options
const CATEGORY_MAP = {
  'Research Scholar / PhD Student': 'Research Scholar',
  'Faculty / Academician (Indian)': 'Author (Academic)',
  'Industry Professional (Indian)': 'Industry Delegate',
  'Student (UG/PG)': 'Student',
  'International Delegate (Online)': 'Other',
  'International Delegate (In-person)': 'Other',
};

const mapToProofCategory = (category) =>
  CATEGORY_MAP[category] || category || 'Author (Academic)';

const bankInfo = {
  accountName:
    'SIES COLLEGE OF MANAGEMENT STUDIES / V SHANKAR / VISWANATHAN S.',
  bankName: 'Union Bank of India',
  accountNo: '520101005664868',
  ifscCode: 'UBIN0905721',
  branch: 'Nerul, Navi Mumbai',
};

export function UploadPaymentProof() {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  // Registration data carried over from the registration form (if any)
  const carriedRegistration = location.state || null;
  const carriedCategory = carriedRegistration?.category || null;

  const buildInitialForm = () => ({
    fullName: carriedRegistration?.fullName || '',
    email: carriedRegistration?.email || '',
    phone: carriedRegistration?.phone || '',
    category: mapToProofCategory(carriedCategory),
    utrNumber: '',
    paymentDate: todayDate,
    amountPaid: '',
    remarks: '',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // Get today's date in local YYYY-MM-DD format
  const today = new Date();
  const todayDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  const [formData, setFormData] = useState(buildInitialForm);

  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (errorMessage) {
      setErrorMessage('');
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      alert('Unable to copy. Please copy the details manually.');
    }
  };

  const validateFile = (file) => {
    if (!file) return;

    const allowedTypes = [
      'application/pdf',
      'image/png',
      'image/jpeg',
    ];

    if (!allowedTypes.includes(file.type)) {
      setErrorMessage('Please upload a PDF, PNG, or JPG file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('File size must be less than 5MB.');
      return;
    }

    setErrorMessage('');
    setSelectedFile(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    validateFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    validateFile(file);
  };

  const removeFile = () => {
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const resetForm = () => {
    setFormData(buildInitialForm());

    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    setErrorMessage('');
    setSubmittedData(null);
    setIsSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!selectedFile) {
      setErrorMessage('Please upload your payment proof.');
      return;
    }

    if (formData.paymentDate !== todayDate) {
      setErrorMessage("Payment date must be today's date.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append('fullName', formData.fullName);
      payload.append('email', formData.email);
      payload.append('phone', formData.phone);
      payload.append('category', formData.category);
      if (carriedRegistration?.registrationId) {
        payload.append('registrationId', carriedRegistration.registrationId);
      }
      payload.append('utrNumber', formData.utrNumber);
      payload.append('paymentDate', formData.paymentDate);
      payload.append('amountPaid', formData.amountPaid);
      payload.append('remarks', formData.remarks);
      payload.append('proofFile', selectedFile);

      const response = await fetch(`${API_URL}/api/proof-submissions`, {
        method: 'POST',
        body: payload,
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || 'Failed to submit payment proof. Please try again.'
        );
      }

      setSubmittedData(result.data);
      setIsSuccess(true);
    } catch (error) {
      setErrorMessage(
        error.message || 'Unable to connect to the server. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-[#1F3589] focus:ring-2 focus:ring-[#1F3589]/10';

  const labelClass =
    'mb-1.5 block text-xs font-semibold text-gray-700';

  const bankDetails = [
    {
      label: 'Account Name',
      value: bankInfo.accountName,
      icon: Building2,
      copy: true,
    },
    {
      label: 'Bank Name',
      value: bankInfo.bankName,
      icon: CreditCard,
    },
    {
      label: 'Account Number',
      value: bankInfo.accountNo,
      icon: Hash,
      copy: true,
    },
    {
      label: 'IFSC Code',
      value: bankInfo.ifscCode,
      icon: FileText,
      copy: true,
    },
    {
      label: 'Branch',
      value: bankInfo.branch,
      icon: MapPin,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EC] px-4 py-5 sm:px-6 sm:py-6">
      <div className="mx-auto max-w-6xl">

        {/* Back Navigation */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1F3589] transition hover:gap-3"
        >
          <ArrowLeft size={17} />
          Back to Home
        </button>

        {/* Page Heading */}
        <div className="mb-5">
          <SectionHeading
            eyebrow="Payment Verification"
            title="Upload Bank Transfer Proof"
            subtitle="Complete your payment and submit your transaction details for verification."
          />
        </div>

        {/* Carried registration summary (if proceeding from registration) */}
        {carriedRegistration && (
          <div className="mb-4 flex flex-col gap-3 rounded-xl border border-[#E5A82B]/40 bg-[#FFF9E9] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F3589] text-xs font-bold text-white">
                {carriedRegistration?.categoryId
                  ? String(carriedRegistration.categoryId).padStart(2, '0')
                  : '✓'}
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A8750B]">
                  Registering for
                </p>
                <p className="text-sm font-bold text-gray-900">
                  {carriedRegistration.category}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-medium text-gray-600">
              <CheckCircle2 size={15} className="text-green-600" />
              <span>
                Delegate details pre-filled from your registration.
              </span>
            </div>
          </div>
        )}

        {isSuccess ? (
          /* Success Screen */
          <div className="mx-auto max-w-2xl rounded-2xl border border-green-100 bg-white p-7 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50">
              <CheckCircle2 size={32} className="text-green-600" />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Payment Proof Submitted!
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">
              Your payment details and receipt have been saved and are
              currently{' '}
              <span className="font-semibold text-[#1F3589]">
                {submittedData?.status || 'pending'}
              </span>{' '}
              verification.
              {submittedData?.utrNumber
                ? ` Reference UTR: ${submittedData.utrNumber}.`
                : ''}
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg bg-[#1F3589] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#172967]"
              >
                Submit Another Receipt
              </button>

              <button
                type="button"
                onClick={() => navigate('/')}
                className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Return to Home
              </button>
            </div>
          </div>
        ) : (
          /* Two Column Layout */
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[0.85fr_1.5fr]">

            {/* LEFT SIDE - BANK DETAILS */}
            <aside className="lg:sticky lg:top-5">
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                {/* Bank Header */}
                <div className="bg-[#1F3589] px-5 py-4 text-white">
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                    <Building2 size={20} />
                  </div>

                  <h2 className="text-lg font-bold">
                    Bank Account Details
                  </h2>

                  <p className="mt-1 text-xs text-white/75">
                    Transfer your registration fee to this account.
                  </p>
                </div>

                {/* Bank Information */}
                <div className="space-y-2.5 p-4">
                  {bankDetails.map((item) => {
                    const Icon = item.icon;
                    const isCopied = copiedField === item.label;

                    return (
                      <div
                        key={item.label}
                        className="rounded-lg border border-gray-100 bg-[#FAFAF8] p-3 transition hover:border-[#E5A82B]/60"
                      >
                        <div className="mb-1.5 flex items-center gap-2 text-gray-500">
                          <Icon size={14} />
                          <span className="text-[10px] font-semibold uppercase tracking-wider">
                            {item.label}
                          </span>
                        </div>

                        <div className="flex items-start justify-between gap-2">
                          <p className="break-words text-xs font-bold leading-relaxed text-gray-800">
                            {item.value}
                          </p>

                          {item.copy && (
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(item.value, item.label)
                              }
                              className="shrink-0 rounded-md p-1.5 text-[#1F3589] transition hover:bg-[#1F3589]/10"
                              title={`Copy ${item.label}`}
                            >
                              {isCopied ? (
                                <Check
                                  size={15}
                                  className="text-green-600"
                                />
                              ) : (
                                <Copy size={15} />
                              )}
                            </button>
                          )}
                        </div>

                        {isCopied && (
                          <p className="mt-1 text-[10px] font-medium text-green-600">
                            Copied successfully!
                          </p>
                        )}
                      </div>
                    );
                  })}

                  {/* Payment Instructions */}
                  <div className="rounded-lg border border-[#E5A82B]/30 bg-[#FFF9E9] p-3">
                    <div className="mb-2 flex items-center gap-2 text-[#A8750B]">
                      <AlertCircle size={16} />
                      <h3 className="text-xs font-bold">
                        Important Instructions
                      </h3>
                    </div>

                    <ul className="space-y-1.5 text-[11px] leading-relaxed text-gray-600">
                      <li>• Verify bank details before payment.</li>
                      <li>• Keep your UTR / Transaction ID handy.</li>
                      <li>• Upload a clear payment receipt.</li>
                      <li>• Accepted formats: PDF, PNG, JPG.</li>
                      <li>• Maximum file size: 5MB.</li>
                    </ul>
                  </div>

                  {/* Security Note */}
                  <div className="flex items-center gap-2 rounded-lg bg-green-50 p-2.5 text-[11px] font-medium text-green-700">
                    <ShieldCheck size={15} />
                    Verify your payment details carefully.
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT SIDE - PAYMENT FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
            >

              {/* Step 1 - Delegate Information */}
              <section>
                <div className="mb-3 flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F3589] text-xs font-bold text-white">
                    1
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-gray-900">
                      Delegate Information
                    </h2>
                    <p className="text-[11px] text-gray-500">
                      Enter your registration details.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Registration Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option>Author (Academic)</option>
                      <option>Research Scholar</option>
                      <option>Student</option>
                      <option>Industry Delegate</option>
                      <option>Co-Author</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
              </section>

              <div className="border-t border-gray-100" />

              {/* Step 2 - Transaction Details */}
              <section>
                <div className="mb-3 flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F3589] text-xs font-bold text-white">
                    2
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-gray-900">
                      Transaction Details
                    </h2>
                    <p className="text-[11px] text-gray-500">
                      Provide your bank transfer information.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      UTR / Transaction ID{' '}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="utrNumber"
                      value={formData.utrNumber}
                      onChange={handleChange}
                      placeholder="Enter UTR / Transaction ID"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Payment Date{' '}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      name="paymentDate"
                      value={formData.paymentDate}
                      onChange={handleChange}
                      min={todayDate}
                      max={todayDate}
                      className={inputClass}
                      required
                    />
                    <p className="mt-1 text-[10px] text-gray-400">
                      Only today's date can be selected.
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Amount Paid (₹){' '}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      name="amountPaid"
                      value={formData.amountPaid}
                      onChange={handleChange}
                      placeholder="Enter amount paid"
                      min="1"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>
              </section>

              <div className="border-t border-gray-100" />

              {/* Step 3 - Upload Payment Proof */}
              <section>
                <div className="mb-3 flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F3589] text-xs font-bold text-white">
                    3
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-gray-900">
                      Upload Payment Proof
                    </h2>
                    <p className="text-[11px] text-gray-500">
                      Upload your payment receipt or screenshot.
                    </p>
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {!selectedFile ? (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`cursor-pointer rounded-xl border-2 border-dashed p-5 text-center transition ${isDragging
                      ? 'border-[#1F3589] bg-[#1F3589]/5'
                      : 'border-gray-200 bg-gray-50 hover:border-[#1F3589]/50 hover:bg-[#1F3589]/5'
                      }`}
                  >
                    <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#1F3589]/10">
                      <Upload size={20} className="text-[#1F3589]" />
                    </div>

                    <p className="text-xs font-semibold text-gray-800">
                      Click to upload or drag and drop
                    </p>

                    <p className="mt-1 text-[11px] text-gray-500">
                      PDF, PNG or JPG (Maximum 5MB)
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-green-200 bg-green-50 p-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <FileText
                        size={20}
                        className="shrink-0 text-green-600"
                      />

                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-gray-800">
                          {selectedFile.name}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={removeFile}
                      className="rounded-lg p-1.5 text-red-500 transition hover:bg-red-50"
                      title="Remove file"
                    >
                      <X size={17} />
                    </button>
                  </div>
                )}
              </section>

              {/* Additional Remarks */}
              <section>
                <label className={labelClass}>
                  Additional Remarks (Optional)
                </label>

                <textarea
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleChange}
                  rows={2}
                  placeholder="Any additional information..."
                  className={inputClass}
                />
              </section>

              {/* Notice */}
              <div className="flex gap-2.5 rounded-lg border border-blue-100 bg-blue-50 p-3">
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0 text-[#1F3589]"
                />

                <p className="text-[11px] leading-relaxed text-gray-600">
                  Ensure that the transaction details match your
                  payment receipt before submitting the form.
                </p>
              </div>

              {/* Error Message */}
              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1F3589] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#172967] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Upload size={17} />
                    Submit Payment Proof
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default UploadPaymentProof;
