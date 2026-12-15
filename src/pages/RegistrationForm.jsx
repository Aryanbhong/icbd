import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Save,
  User,
  Mail,
  Phone,
} from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { feeCategories, registrationFields } from '../data/fees';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function buildEmptyForm(categoryId) {
  const fields = registrationFields[categoryId] || [];
  const base = { fullName: '', email: '', phone: '' };
  fields.forEach((f) => {
    base[f.name] = '';
  });
  return base;
}

export function RegistrationForm() {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const id = Number(categoryId);

  const category = feeCategories.find((c) => c.id === id);
  const extraFields = registrationFields[id] || [];

  const [formData, setFormData] = useState(() => buildEmptyForm(id));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setFormData(buildEmptyForm(id));
    setErrorMessage('');
    setIsSuccess(false);
    setSubmittedData(null);
  }, [id]);

  if (!category) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F5EC] px-4">
        <div className="max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <AlertCircle size={36} className="mx-auto text-red-500" />
          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Invalid Registration Category
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            The selected category could not be found.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1F3589] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#172967]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (errorMessage) setErrorMessage('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    for (const field of extraFields) {
      if (field.required && !String(formData[field.name] || '').trim()) {
        setErrorMessage(`${field.label} is required.`);
        return;
      }
    }

    setIsSubmitting(true);

    const extra = {};
    extraFields.forEach((f) => {
      const val = String(formData[f.name] || '').trim();
      if (val) extra[f.name] = val;
    });

    try {
      const payload = {
        categoryId: id,
        category: category.category,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        extraFields: extra,
      };

      const response = await fetch(`${API_URL}/api/registrations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || 'Failed to save registration. Please try again.'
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

  const labelClass = 'mb-1.5 block text-xs font-semibold text-gray-700';

  return (
    <div className="min-h-screen bg-[#F8F5EC] px-4 py-5 sm:px-6 sm:py-6">
      <div className="mx-auto max-w-4xl">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1F3589] transition hover:gap-3"
        >
          <ArrowLeft size={17} />
          Back to Home
        </button>

        <div className="mb-5">
          <SectionHeading
            eyebrow={category.category}
            title="Conference Registration"
            subtitle="Fill in the details below to register. Your information is stored securely."
          />
        </div>

        {isSuccess ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-green-100 bg-white p-7 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50">
              <CheckCircle2 size={32} className="text-green-600" />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Registration Submitted!
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">
              Thank you, {submittedData?.fullName}. Your registration for the{' '}
              <span className="font-semibold text-[#1F3589]">
                {submittedData?.category}
              </span>{' '}
              category has been saved and is currently{' '}
              <span className="font-semibold text-[#1F3589]">
                {submittedData?.status || 'pending'}
              </span>{' '}
              review.
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() =>
                  navigate('/upload-payment-proof', {
                    state: {
                      registrationId: submittedData?._id,
                      category: submittedData?.category,
                      categoryId: submittedData?.categoryId ?? id,
                      fullName: submittedData?.fullName,
                      email: submittedData?.email,
                      phone: submittedData?.phone,
                    },
                  })
                }
                className="rounded-lg bg-[#1F3589] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#172967]"
              >
                Proceed to Payment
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
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6"
          >
            {/* Category summary */}
            <div className="flex items-center gap-3 rounded-xl border border-[#E5A82B]/40 bg-[#FFF9E9] p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1F3589] text-sm font-bold text-white">
                {String(id).padStart(2, '0')}
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A8750B]">
                  Selected Category
                </p>
                <p className="text-sm font-bold text-gray-900 sm:text-base">
                  {category.category}
                </p>
              </div>
            </div>

            {/* Step 1 - Personal details */}
            <section>
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F3589] text-xs font-bold text-white">
                  1
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900">
                    Personal Details
                  </h2>
                  <p className="text-[11px] text-gray-500">
                    Enter your contact information.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={`${inputClass} pl-9`}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`${inputClass} pl-9`}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      className={`${inputClass} pl-9`}
                      required
                    />
                  </div>
                </div>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Step 2 - Category-specific details */}
            <section>
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F3589] text-xs font-bold text-white">
                  2
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900">
                    {category.category}
                  </h2>
                  <p className="text-[11px] text-gray-500">
                    Provide the additional details required for this category.
                  </p>
                </div>
              </div>

              {extraFields.length === 0 ? (
                <p className="rounded-lg bg-gray-50 p-4 text-xs text-gray-500">
                  No additional details are required for this category.
                </p>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {extraFields.map((field) => (
                    <div key={field.name} className={field.required ? '' : 'sm:col-span-2'}>
                      <label className={labelClass}>
                        {field.label}{' '}
                        {field.required && (
                          <span className="text-red-500">*</span>
                        )}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name] || ''}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        className={inputClass}
                        required={field.required}
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>

            <div className="border-t border-gray-100" />

            <div className="flex gap-2.5 rounded-lg border border-blue-100 bg-blue-50 p-3">
              <ShieldCheck
                size={17}
                className="mt-0.5 shrink-0 text-[#1F3589]"
              />
              <p className="text-[11px] leading-relaxed text-gray-600">
                Your details are stored securely and will only be used for
                conference registration and communication.
              </p>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1F3589] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#172967] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Submit Registration
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default RegistrationForm;
