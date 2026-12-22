"use client";

import React, { useId, useState } from "react";
import { User, Phone, Mail, Calendar, Lock } from "lucide-react";

const INITIAL_STATE = {
  name: "",
  phone: "",
  email: "",
  message:
    "Free Consultation Request from Tampa Rideshare Accident Lawyer SEO Page",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const PHONE_REGEX = /^\+?[\d\s().-]+$/;

const hasBalancedParens = (value) => {
  if (/\(\s*\)/.test(value)) return false;
  let depth = 0;
  for (const ch of value) {
    if (ch === "(") depth += 1;
    if (ch === ")") depth -= 1;
    if (depth < 0 || depth > 1) return false;
  }
  return depth === 0;
};

const validate = (values) => {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = "Full name is required!";
  }
  const phoneTrimmed = values.phone.trim();
  const phoneDigits = phoneTrimmed.replace(/\D/g, "");
  if (!phoneTrimmed) {
    errors.phone = "Phone number is required!";
  } else if (
    !PHONE_REGEX.test(phoneTrimmed) ||
    !hasBalancedParens(phoneTrimmed) ||
    phoneDigits.length < 10 ||
    phoneDigits.length > 15
  ) {
    errors.phone = "This is not a valid phone number!";
  }
  if (!values.email.trim()) {
    errors.email = "Email address is required!";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "This is not a valid email format!";
  }
  return errors;
};

const FreeEvaluationCard = ({ className = "" }) => {
  const formId = useId();
  const [emailForm, setEmailForm] = useState(INITIAL_STATE);
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate(emailForm);
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      const [{ send }, { default: Swal }] = await Promise.all([
        import("emailjs-com"),
        import("sweetalert2"),
      ]);

      await send(
        "service_du7590l",
        "template_gkqbvb9",
        emailForm,
        "igJ5_f7vinFq47loI"
      );

      setLoading(false);
      await Swal.fire({
        icon: "success",
        title: "Submission Successful",
        text: "Thank you for reaching out. Your information has been successfully submitted. Our team will respond to your inquiry shortly.",
        confirmButtonColor: "#1E2538",
      });
      setEmailForm(INITIAL_STATE);
    } catch {
      setLoading(false);
      try {
        const { default: Swal } = await import("sweetalert2");
        await Swal.fire({
          icon: "error",
          title: "Submission Failed",
          text: "Something went wrong! Please try again later or call us directly.",
          confirmButtonColor: "#CE2523",
        });
      } catch {
        // Handled by clearing loading state
      }
    }
  };

  return (
    <div
      className={`bg-white rounded-[24px] shadow-[0_15px_60px_rgba(0,0,0,0.06)] border border-gray-100 p-5 sm:p-6 lg:p-10 ${className}`}
    >
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-center">
        {/* Left Side: Case Evaluation Info */}
        <div className="flex-1 flex flex-col justify-between space-y-4 lg:max-w-[42%]">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <h2 className="text-xl md:text-[27px] font-extrabold text-secondary leading-tight pt-1">
                Schedule Your Free, Confidential <br />
                <span className="text-primary">
                  Tampa Rideshare Accident Case Evaluation Today
                </span>
              </h2>
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
              Carter Injury Law examines the legal relationships between
              rideshare drivers, transportation network companies and insurance
              companies after a crash. Our legal team clarifies your rights and
              evaluates every applicable insurance policy during the
              consultation.
            </p>
          </div>

          {/* Phone CTA */}
          <a
            href="tel:+18139220228"
            className="flex items-center gap-3 group w-fit hover:scale-105 transition-transform duration-300"
          >
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-200 mt-4">
              <Phone
                className="w-4 h-4 text-primary"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>

            <div className="mt-4">
              <p className="text-black text-[15px] font-bold">Call Our Team</p>
              <p className="text-primary font-extrabold text-base md:text-2xl leading-tight group-hover:underline">
                (813) 922-0228
              </p>
            </div>
          </a>
        </div>

        {/* Vertical Divider */}
        <div className="hidden lg:block w-px bg-gray-200 self-stretch my-1" />

        {/* Right Side: Consultation Form */}
        <div className="flex-[1.3] flex flex-col justify-center w-full">
          <form className="space-y-3" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="relative">
                <label htmlFor={`${formId}-name`} className="sr-only">
                  Full Name
                </label>
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <User className="w-4 h-4" aria-hidden="true" />
                </div>
                <input
                  id={`${formId}-name`}
                  type="text"
                  autoComplete="name"
                  placeholder="Full Name"
                  value={emailForm.name}
                  onChange={(e) =>
                    setEmailForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  aria-invalid={Boolean(formErrors.name)}
                  aria-describedby={
                    formErrors.name ? `${formId}-name-error` : undefined
                  }
                  className={`w-full pl-10 pr-3 py-2.5 bg-white border ${
                    formErrors.name ? "border-primary" : "border-gray-200"
                  } rounded-xl text-secondary text-xs sm:text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-200`}
                />
                {formErrors.name && (
                  <p
                    id={`${formId}-name-error`}
                    role="alert"
                    className="text-primary text-[10px] mt-0.5 font-medium"
                  >
                    {formErrors.name}
                  </p>
                )}
              </div>

              <div className="relative">
                <label htmlFor={`${formId}-phone`} className="sr-only">
                  Phone Number
                </label>
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <input
                  id={`${formId}-phone`}
                  type="tel"
                  autoComplete="tel"
                  placeholder="Phone Number"
                  value={emailForm.phone}
                  onChange={(e) =>
                    setEmailForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  aria-invalid={Boolean(formErrors.phone)}
                  aria-describedby={
                    formErrors.phone ? `${formId}-phone-error` : undefined
                  }
                  className={`w-full pl-10 pr-3 py-2.5 bg-white border ${
                    formErrors.phone ? "border-primary" : "border-gray-200"
                  } rounded-xl text-secondary text-xs sm:text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-200`}
                />
                {formErrors.phone && (
                  <p
                    id={`${formId}-phone-error`}
                    role="alert"
                    className="text-primary text-[10px] mt-0.5 font-medium"
                  >
                    {formErrors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="relative">
              <label htmlFor={`${formId}-email`} className="sr-only">
                Email Address
              </label>
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </div>
              <input
                id={`${formId}-email`}
                type="email"
                autoComplete="email"
                placeholder="Email Address"
                value={emailForm.email}
                onChange={(e) =>
                  setEmailForm((prev) => ({ ...prev, email: e.target.value }))
                }
                aria-invalid={Boolean(formErrors.email)}
                aria-describedby={
                  formErrors.email ? `${formId}-email-error` : undefined
                }
                className={`w-full pl-10 pr-3 py-2.5 bg-white border ${
                  formErrors.email ? "border-primary" : "border-gray-200"
                } rounded-xl text-secondary text-xs sm:text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-200`}
              />
              {formErrors.email && (
                <p
                  id={`${formId}-email-error`}
                  role="alert"
                  className="text-primary text-[10px] mt-0.5 font-medium"
                >
                  {formErrors.email}
                </p>
              )}
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/95 text-white font-extrabold tracking-wider uppercase py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-bold">
                  {loading ? "SENDING REQUEST..." : "GET MY FREE CONSULTATION"}
                </span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500 pt-0.5">
              <Lock className="w-3 h-3 text-gray-400" aria-hidden="true" />
              <span>100% Confidential. No Obligation.</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FreeEvaluationCard;
