import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';

import { SectionHeading } from '../ui/SectionHeading';
import {
  feeCategories,
  gstRate,
  registrationBenefits,
} from '../../data/fees';

function formatAmount(amount, currency = 'INR') {
  if (amount === null || amount === undefined) return '—';
  if (currency === 'USD') return `$${amount}`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

function calculateGst(amount, rate) {
  if (amount === null || amount === undefined) return 0;
  return Math.round(amount * (rate / 100));
}

export function Registration() {
  const navigate = useNavigate();

  const [selectedId, setSelectedId] = useState(feeCategories[0]?.id || 1);
  const [includeGst, setIncludeGst] = useState(true);

  const activeCategory =
    feeCategories.find((item) => item.id === selectedId) || feeCategories[0];

  const isUsd = activeCategory.currency === 'USD';
  const currentGstRate = isUsd ? 0 : gstRate;

  const baseRegular = activeCategory.regular || 0;
  const baseEarly = activeCategory.earlyBird || 0;

  const regularGst = calculateGst(baseRegular, currentGstRate);
  const earlyGst = calculateGst(baseEarly, currentGstRate);

  const totalRegular = baseRegular + (includeGst ? regularGst : 0);
  const totalEarly = baseEarly + (includeGst ? earlyGst : 0);

  return (
    <section
      id="registration"
      aria-labelledby="registration-heading"
      className="relative isolate overflow-hidden px-4 py-14 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-10 xl:px-12"
      style={{ background: '#F8F5EC' }}
    >
      {/* Ambient Background Glow */}
      <div
        className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full blur-[120px]"
        style={{ background: 'rgba(31,53,137,0.06)' }}
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full blur-[120px]"
        style={{ background: 'rgba(229,168,43,0.10)' }}
      />

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 lg:gap-12">

        {/* Section Heading */}
        <div className="w-full max-w-3xl text-center">
          <SectionHeading
            title="Registration Fees"
            subtitle={`Select your category below to view applicable fees and inclusions. GST @ ${gstRate}% applied where applicable.`}
            id="registration-heading"
          />
        </div>

        {/* GST Toggle */}
        <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-2.5 shadow-sm transition-shadow duration-300 hover:shadow-md">
          <span className="text-[11px] font-semibold text-slate-700 sm:text-xs">
            Include GST ({gstRate}%) in rates
          </span>

          <button
            type="button"
            onClick={() => setIncludeGst(!includeGst)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3589] focus-visible:ring-offset-2 ${includeGst ? 'bg-[#1F3589]' : 'bg-slate-300'
              }`}
            role="switch"
            aria-checked={includeGst}
            aria-label="Include GST in registration fees"
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition duration-200 ease-in-out ${includeGst ? 'translate-x-4' : 'translate-x-0'
                }`}
            />
          </button>
        </div>

        {/* Main Workspace */}
        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">

          {/* Category List */}
          <div className="flex flex-col gap-2 lg:col-span-5">
            <div className="mb-2">
              <h3
                className="font-serif text-lg font-bold text-[#1F3589] sm:text-xl"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Registration Categories
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Choose a category to view the applicable fee.
              </p>
            </div>

            {feeCategories.map((fee) => {
              const isSelected = fee.id === selectedId;

              return (
                <button
                  key={fee.id}
                  type="button"
                  onClick={() => setSelectedId(fee.id)}
                  aria-pressed={isSelected}
                  className={`group flex items-center justify-between gap-3 rounded-xl p-3.5 text-left transition-all duration-200 sm:p-4 ${isSelected
                      ? 'bg-[#1F3589] text-white shadow-md'
                      : 'border border-slate-200/80 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-[#1F3589]/40 hover:shadow-sm'
                    }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`text-xs font-bold ${isSelected ? 'text-[#E5A82B]' : 'text-slate-400'
                        }`}
                    >
                      {String(fee.id).padStart(2, '0')}
                    </span>

                    <div className="min-w-0">
                      <p className="text-xs font-semibold leading-snug sm:text-sm">
                        {fee.category}
                      </p>

                      {fee.note && (
                        <p
                          className={`mt-1 text-[10px] leading-relaxed sm:text-xs ${isSelected ? 'text-slate-200' : 'text-slate-500'
                            }`}
                        >
                          {fee.note}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="ml-2 flex shrink-0 items-center gap-2">
                    <span
                      className={`text-xs font-bold sm:text-sm ${isSelected ? 'text-[#E5A82B]' : 'text-[#1F3589]'
                        }`}
                    >
                      {formatAmount(fee.regular, fee.currency)}
                    </span>

                    <ChevronRight
                      size={15}
                      className={`transition-transform duration-200 group-hover:translate-x-0.5 ${isSelected ? 'text-[#E5A82B]' : 'text-slate-400'
                        }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Details Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_35px_rgba(31,53,137,0.05)] sm:p-6 lg:p-7"
              >
                <div>
                  {/* Category Title */}
                  <div className="border-b border-slate-100 pb-5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#855800]">
                      <ShieldCheck size={13} />
                      Selected Category
                    </span>

                    <h3
                      className="mt-2 font-serif text-xl font-bold leading-snug text-[#1F3589] sm:text-2xl"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {activeCategory.category}
                    </h3>
                  </div>

                  {/* Fee Options */}
                  <div className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

                    {/* Early Bird */}
                    <div className="rounded-xl border border-slate-200 bg-[#FEF7E6]/50 p-4 sm:p-5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs">
                        Early Bird Fee
                      </span>

                      <p className="mt-2 text-xl font-bold text-[#1F3589] sm:text-2xl">
                        {formatAmount(totalEarly, activeCategory.currency)}
                      </p>

                      {includeGst && !isUsd && (
                        <p className="mt-2 text-[10px] leading-relaxed text-slate-500 sm:text-[11px]">
                          Base rate: {formatAmount(baseEarly)} + {currentGstRate}% GST
                        </p>
                      )}
                    </div>

                    {/* Standard Fee */}
                    <div className="rounded-xl border border-[#1F3589] bg-[#1F3589] p-4 text-white shadow-md sm:p-5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E5A82B] sm:text-xs">
                        Standard Fee
                      </span>

                      <p className="mt-2 text-xl font-bold sm:text-2xl">
                        {formatAmount(totalRegular, activeCategory.currency)}
                      </p>

                      {includeGst && !isUsd && (
                        <p className="mt-2 text-[10px] leading-relaxed text-slate-200 sm:text-[11px]">
                          Base rate: {formatAmount(baseRegular)} + {currentGstRate}% GST
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Registration Benefits */}
                  <div className="space-y-3">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Registration Benefits
                    </h4>

                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {registrationBenefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-[11px] font-medium leading-relaxed text-slate-700 sm:text-xs"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-[#E5A82B]"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Registration Button */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => navigate(`/register/${selectedId}`)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F3589] py-3.5 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#101D4B] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A82B] focus-visible:ring-offset-2 sm:text-sm"
                  >
                    Proceed to Registration
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Registration;
