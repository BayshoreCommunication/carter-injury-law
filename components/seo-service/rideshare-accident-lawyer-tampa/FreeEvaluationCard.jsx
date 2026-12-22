"use client";

import React, { useId, useState } from "react";
import { User, Phone, Mail } from "lucide-react";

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
      className={`bg-white rounded-[24px] shadow-[0_15px_60px_rgba(0,0,0,0.08)] border border-gray-100 p-6 sm:p-8 lg:p-10 ${className}`}
    >
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center">
        <div className="flex-1 space-y-3 lg:max-w-[46%]">
          <h2 className="text-xl md:text-[26px] font-extrabold text-secondary leading-tight">
            Schedule Your Free, Confidential Tampa Rideshare Accident Case
            Evaluation Today
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
            Carter Injury Law examines the legal relationships between rideshare
            drivers, transportation network companies and insurance companies
            after a crash. Our legal team clarifies your rights and evaluates
            every applicable insurance policy during the consultation.
          </p>
        </div>

        <div className="hidden lg:block w-px bg-gray-200 self-stretch my-1" />

        <div className="flex-[1.2] flex flex-col justify-center w-full">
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
                  } rounded-xl text-secondary text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary`}
                />
                {formErrors.name && (
                  <p
                    id={`${formId}-name-error`}
                    role="alert"
                    className="text-primary text-xs mt-1 font-medium"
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
                  } rounded-xl text-secondary text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary`}
                />
                {formErrors.phone && (
                  <p
                    id={`${formId}-phone-error`}
                    role="alert"
                    className="text-primary text-xs mt-1 font-medium"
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
                } rounded-xl text-secondary text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary`}
              />
              {formErrors.email && (
                <p
                  id={`${formId}-email-error`}
                  role="alert"
                  className="text-primary text-xs mt-1 font-medium"
                >
                  {formErrors.email}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-[#b51d1b] text-white font-bold tracking-wider uppercase py-3.5 rounded-xl shadow-md transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed text-sm"
            >
              {loading ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FreeEvaluationCard;
