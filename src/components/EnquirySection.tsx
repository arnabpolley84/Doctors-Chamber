import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Phone, Send } from 'lucide-react';
import {
  BUSINESS,
  ENQUIRY_REQUIREMENTS,
  type EnquiryRequirement,
} from '../data/siteData';
import { Reveal } from './Reveal';

interface EnquirySectionProps {
  selectedRequirement: EnquiryRequirement;
  onRequirementChange: (value: EnquiryRequirement) => void;
}

interface EnquiryFormState {
  patientName: string;
  phone: string;
  email: string;
  requirement: EnquiryRequirement;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface FormErrors {
  patientName?: string;
  phone?: string;
  email?: string;
  requirement?: string;
  preferredDate?: string;
  preferredTime?: string;
}

interface SubmittedReceipt {
  reference: string;
  patientName: string;
  requirement: EnquiryRequirement;
  phone: string;
  preferredDate: string;
  preferredTime: string;
}

const PHONE_REGEX = /^[+]?[\d\s\-()]{10,16}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function EnquirySection({
  selectedRequirement,
  onRequirementChange,
}: EnquirySectionProps) {
  const [form, setForm] = useState<EnquiryFormState>({
    patientName: '',
    phone: '',
    email: '',
    requirement: selectedRequirement,
    preferredDate: '',
    preferredTime: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, requirement: selectedRequirement }));
  }, [selectedRequirement]);

  const validate = (state: EnquiryFormState): FormErrors => {
    const next: FormErrors = {};
    if (!state.patientName.trim() || state.patientName.trim().length < 2) {
      next.patientName = 'Please enter the patient name.';
    }
    const digitCount = state.phone.replace(/\D/g, '').length;
    if (!state.phone.trim() || !PHONE_REGEX.test(state.phone.trim()) || digitCount < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!state.email.trim() || !EMAIL_REGEX.test(state.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!state.requirement) {
      next.requirement = 'Please select a consultation requirement.';
    }
    if (!state.preferredDate) {
      next.preferredDate = 'Please select a preferred date.';
    }
    if (!state.preferredTime) {
      next.preferredTime = 'Please select a preferred time.';
    }
    return next;
  };

  const handleFieldChange = <K extends keyof EnquiryFormState>(
    key: K,
    value: EnquiryFormState[K]
  ) => {
    const updated = { ...form, [key]: value };
    setForm(updated);
    if (key === 'requirement') {
      onRequirementChange(value as EnquiryRequirement);
    }
    if (submitAttempted) {
      setErrors(validate(updated));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    // Prepared for future backend API integration (e.g. POST /api/enquiries)
    const refNumber = `DC-${String(Date.now()).slice(-6)}`;
    setReceipt({
      reference: refNumber,
      patientName: form.patientName.trim(),
      requirement: form.requirement,
      phone: form.phone.trim(),
      preferredDate: form.preferredDate,
      preferredTime: form.preferredTime,
    });
  };

  const handleReset = () => {
    setReceipt(null);
    setSubmitAttempted(false);
    setErrors({});
    setForm({
      patientName: '',
      phone: '',
      email: '',
      requirement: selectedRequirement,
      preferredDate: '',
      preferredTime: '',
      message: '',
    });
  };

  const inputBase =
    'w-full min-h-[48px] bg-white border border-[#D4DAE3] px-4 py-2.5 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] rounded-[3px] transition-colors focus:outline-none focus:border-[#0073E6] focus:ring-2 focus:ring-[#0073E6]/15';

  return (
    <section
      id="enquiry"
      className="bg-[#F4F6F9] py-20 sm:py-24 lg:py-32 border-t border-b border-[#E2E6EC]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Guidance Column */}
          <Reveal direction="left" className="lg:col-span-5">
            <p className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0073E6]">
              Appointment &amp; Service Enquiry
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111827]">
              Find the Right Consultation for Your Needs
            </h2>
            <p className="mt-5 text-[16px] leading-[1.72] text-[#4B5563]">
              Send us your consultation or service enquiry below. Please note that submitting this
              form registers an enquiry only and does not confirm a booked appointment.
            </p>

            <div className="mt-8 border-t border-[#DDE2EA] pt-7 space-y-5">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  Direct Enquiry Line
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2 font-display text-[22px] font-extrabold tabular-nums text-[#111827] hover:text-[#0073E6] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#0073E6]" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  Listed Opening Information
                </p>
                <p className="mt-1 text-[15px] font-semibold text-[#111827]">
                  {BUSINESS.openingInfo}
                </p>
                <p className="mt-1 text-[13px] leading-[1.6] text-[#6B7280]">
                  {BUSINESS.openingNote}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal
            direction="right"
            delayMs={80}
            className="lg:col-span-7 bg-white border border-[#E2E6EC] p-6 sm:p-10 shadow-[0_24px_60px_-34px_rgba(15,23,36,0.2)]"
          >
            {receipt ? (
              <div className="py-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3 text-[#047857]">
                  <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-[22px] font-bold text-[#111827]">
                      Enquiry Recorded
                    </h3>
                    <p className="mt-1 text-[14px] text-[#4B5563]">
                      Reference <span className="font-semibold tabular-nums">{receipt.reference}</span>
                      . This is an appointment or service enquiry summary — not a confirmed booking.
                    </p>
                  </div>
                </div>

                <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-[#E2E6EC] py-5 text-[14px]">
                  <div>
                    <dt className="text-[#6B7280]">Patient Name</dt>
                    <dd className="mt-0.5 font-semibold text-[#111827]">{receipt.patientName}</dd>
                  </div>
                  <div>
                    <dt className="text-[#6B7280]">Phone Number</dt>
                    <dd className="mt-0.5 font-semibold tabular-nums text-[#111827]">
                      {receipt.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6B7280]">Requirement</dt>
                    <dd className="mt-0.5 font-semibold text-[#111827]">{receipt.requirement}</dd>
                  </div>
                  <div>
                    <dt className="text-[#6B7280]">Preferred Slot</dt>
                    <dd className="mt-0.5 font-semibold tabular-nums text-[#111827]">
                      {receipt.preferredDate} · {receipt.preferredTime}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 text-[14px] leading-[1.65] text-[#4B5563]">
                  To confirm doctor availability and final timings immediately, please call the
                  centre on{' '}
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold text-[#0073E6] hover:underline tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  .
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 inline-flex items-center justify-center border border-[#111827] hover:bg-[#111827] hover:text-white text-[#111827] text-[14px] font-semibold px-6 min-h-[46px] rounded-[3px] transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-6">
                  <h3 className="font-display text-[21px] font-bold text-[#111827]">
                    Send an Enquiry
                  </h3>
                  <p className="mt-1 text-[13px] text-[#6B7280]">
                    Fields marked with * are required. Online submission records an enquiry only.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patientName"
                      className="block text-[13px] font-semibold text-[#1F2937] mb-1.5"
                    >
                      Patient Name *
                    </label>
                    <input
                      id="patientName"
                      name="patientName"
                      type="text"
                      autoComplete="name"
                      value={form.patientName}
                      onChange={(e) => handleFieldChange('patientName', e.target.value)}
                      placeholder="Full name"
                      aria-invalid={Boolean(errors.patientName)}
                      aria-describedby={errors.patientName ? 'patientName-error' : undefined}
                      className={`${inputBase} ${errors.patientName ? 'border-[#DC2626]' : ''}`}
                    />
                    {errors.patientName && (
                      <p
                        id="patientName-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#DC2626]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.patientName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[13px] font-semibold text-[#1F2937] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="e.g. 098300 00000"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={`${inputBase} tabular-nums ${errors.phone ? 'border-[#DC2626]' : ''}`}
                    />
                    {errors.phone && (
                      <p
                        id="phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#DC2626]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[13px] font-semibold text-[#1F2937] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`${inputBase} ${errors.email ? 'border-[#DC2626]' : ''}`}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#DC2626]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="requirement"
                      className="block text-[13px] font-semibold text-[#1F2937] mb-1.5"
                    >
                      Consultation Requirement *
                    </label>
                    <select
                      id="requirement"
                      name="requirement"
                      value={form.requirement}
                      onChange={(e) =>
                        handleFieldChange('requirement', e.target.value as EnquiryRequirement)
                      }
                      aria-invalid={Boolean(errors.requirement)}
                      className={inputBase}
                    >
                      {ENQUIRY_REQUIREMENTS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-[13px] font-semibold text-[#1F2937] mb-1.5"
                    >
                      Preferred Appointment Date *
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
                      className={`${inputBase} tabular-nums ${
                        errors.preferredDate ? 'border-[#DC2626]' : ''
                      }`}
                    />
                    {errors.preferredDate && (
                      <p
                        id="preferredDate-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#DC2626]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferredTime"
                      className="block text-[13px] font-semibold text-[#1F2937] mb-1.5"
                    >
                      Preferred Time *
                    </label>
                    <input
                      id="preferredTime"
                      name="preferredTime"
                      type="time"
                      value={form.preferredTime}
                      onChange={(e) => handleFieldChange('preferredTime', e.target.value)}
                      aria-invalid={Boolean(errors.preferredTime)}
                      aria-describedby={errors.preferredTime ? 'preferredTime-error' : undefined}
                      className={`${inputBase} tabular-nums ${
                        errors.preferredTime ? 'border-[#DC2626]' : ''
                      }`}
                    />
                    {errors.preferredTime && (
                      <p
                        id="preferredTime-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#DC2626]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredTime}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="message"
                    className="block text-[13px] font-semibold text-[#1F2937] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Share your consultation or service enquiry details..."
                    className="w-full bg-white border border-[#D4DAE3] px-4 py-3 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] rounded-[3px] transition-colors focus:outline-none focus:border-[#0073E6] focus:ring-2 focus:ring-[#0073E6]/15 resize-y"
                  />
                </div>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="btn-sheen inline-flex items-center justify-center gap-2 bg-[#0073E6] hover:bg-[#005BB8] text-white text-[14px] font-semibold px-8 min-h-[50px] rounded-[3px] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] focus-visible:ring-offset-2"
                  >
                    <span>Submit Enquiry</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <p className="text-[12px] text-[#6B7280]">
                    Submission logs an enquiry, not a confirmed appointment.
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
