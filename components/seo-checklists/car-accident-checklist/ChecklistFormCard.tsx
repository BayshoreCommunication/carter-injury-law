"use client";

import React, { useState } from "react";
import { send } from "emailjs-com";
import Swal from "sweetalert2";
import { Lock, Mail, Phone, User } from "lucide-react";
import { heroContent } from "./carAccidentChecklistData";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const DEFAULT_MESSAGE = "Free Florida Car Accident Checklist Request";

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  message: DEFAULT_MESSAGE,
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  const phoneCharsRegex = /^[0-9+\-().\s]+$/;

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const trimmedPhone = values.phone.trim();
  if (trimmedPhone) {
    const digitCount = trimmedPhone.replace(/\D/g, "").length;
    if (!phoneCharsRegex.test(trimmedPhone) || digitCount < 7 || digitCount > 15) {
      errors.phone = "Please enter a valid phone number.";
    }
  }

  return errors;
}

export default function ChecklistFormCard() {
  const [formValues, setFormValues] = useState<FormValues>(INITIAL_VALUES);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof FormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field as keyof FormErrors]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validateForm(formValues);
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      await send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_du7590l",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_gkqbvb9",
        {
          name: formValues.name.trim(),
          email: formValues.email.trim(),
          phone: formValues.phone.trim() || "Not provided",
          message: formValues.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "igJ5_f7vinFq47loI"
      );

      setFormValues(INITIAL_VALUES);
      await Swal.fire({
        icon: "success",
        title: "Checklist Request Received",
        text: "Thank you. Your Free Florida Car Accident Checklist request has been submitted, and you can also review every step below right away.",
        confirmButtonColor: "#1E2538",
      });
    } catch (error) {
      console.error("Checklist form submission failed:", error);
      await Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: "Something went wrong while sending your request. Please try again or call us directly at (813) 922-0228.",
        confirmButtonColor: "#CE2523",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full rounded-2xl bg-white p-6 sm:p-8 text-[#1E2538] shadow-[0_20px_60px_rgba(0,0,0,0.28)] border border-white/20">
      <div className="mb-5">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary mb-2">
          <span className="h-2 w-2 rounded-full bg-primary" />
          Free Instant Guide
        </div>
        <h2 className="text-2xl sm:text-[26px] font-extrabold text-secondary leading-tight">
          {heroContent.formHeading}
        </h2>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="checklist-name"
            className="mb-1.5 block text-sm font-semibold text-secondary"
          >
            Name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              id="checklist-name"
              name="name"
              type="text"
              autoComplete="name"
              aria-required="true"
              aria-invalid={Boolean(formErrors.name)}
              aria-describedby={formErrors.name ? "checklist-name-error" : undefined}
              value={formValues.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Your full name"
              className={`h-12 w-full rounded-lg border bg-white pl-10 pr-3.5 text-base text-secondary placeholder:text-gray-400 transition focus:outline-none focus:ring-2 focus:ring-primary/25 ${
                formErrors.name
                  ? "border-primary focus:border-primary"
                  : "border-gray-300 focus:border-secondary"
              }`}
            />
          </div>
          {formErrors.name && (
            <p
              id="checklist-name-error"
              role="alert"
              className="mt-1 text-xs font-medium text-primary"
            >
              {formErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="checklist-email"
            className="mb-1.5 block text-sm font-semibold text-secondary"
          >
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              id="checklist-email"
              name="email"
              type="email"
              autoComplete="email"
              aria-required="true"
              aria-invalid={Boolean(formErrors.email)}
              aria-describedby={formErrors.email ? "checklist-email-error" : undefined}
              value={formValues.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="you@example.com"
              className={`h-12 w-full rounded-lg border bg-white pl-10 pr-3.5 text-base text-secondary placeholder:text-gray-400 transition focus:outline-none focus:ring-2 focus:ring-primary/25 ${
                formErrors.email
                  ? "border-primary focus:border-primary"
                  : "border-gray-300 focus:border-secondary"
              }`}
            />
          </div>
          {formErrors.email && (
            <p
              id="checklist-email-error"
              role="alert"
              className="mt-1 text-xs font-medium text-primary"
            >
              {formErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="checklist-phone"
            className="mb-1.5 block text-sm font-semibold text-secondary"
          >
            Phone (optional)
          </label>
          <div className="relative">
            <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              id="checklist-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              aria-invalid={Boolean(formErrors.phone)}
              aria-describedby={formErrors.phone ? "checklist-phone-error" : undefined}
              value={formValues.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="(813) 555-0199"
              className={`h-12 w-full rounded-lg border bg-white pl-10 pr-3.5 text-base text-secondary placeholder:text-gray-400 transition focus:outline-none focus:ring-2 focus:ring-primary/25 ${
                formErrors.phone
                  ? "border-primary focus:border-primary"
                  : "border-gray-300 focus:border-secondary"
              }`}
            />
          </div>
          {formErrors.phone && (
            <p
              id="checklist-phone-error"
              role="alert"
              className="mt-1 text-xs font-medium text-primary"
            >
              {formErrors.phone}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 flex h-[54px] w-full items-center justify-center rounded-lg bg-primary px-6 text-base sm:text-lg font-bold text-white shadow-md transition duration-200 hover:bg-[#b51e1c] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Sending..." : heroContent.submitLabel}
        </button>

        <p className="flex items-start gap-2 pt-1 text-xs leading-relaxed text-gray-500">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400" />
          <span>{heroContent.formDisclaimer}</span>
        </p>
      </form>
    </div>
  );
}
