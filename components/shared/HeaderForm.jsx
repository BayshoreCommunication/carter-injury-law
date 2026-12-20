"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { IoCall } from "react-icons/io5";

const INITIAL_FORM_STATE = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

const validateForm = (values) => {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required!";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required!";
  } else if (!EMAIL_REGEX.test(values.email)) {
    errors.email = "This is not a valid email format!";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone number is required!";
  }

  if (!values.message.trim()) {
    errors.message = "Message is required!";
  }

  return errors;
};

const HeaderForm = ({ className = "" }) => {
  const formId = useId();
  const [emailForm, setEmailForm] = useState(INITIAL_FORM_STATE);
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const nameId = `${formId}-name`;
  const phoneId = `${formId}-phone`;
  const emailId = `${formId}-email`;
  const messageId = `${formId}-message`;

  const nameErrorId = `${nameId}-error`;
  const phoneErrorId = `${phoneId}-error`;
  const emailErrorId = `${emailId}-error`;
  const messageErrorId = `${messageId}-error`;

  const handleFieldChange = (field) => (event) => {
    const { value } = event.target;
    setEmailForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm(emailForm);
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
        text: "Thank you for reaching out. Your information has been successfully submitted. Our team will respond to your inquiry shortly.",
        confirmButtonColor: "#131b2a",
      });
      setEmailForm(INITIAL_FORM_STATE);
    } catch {
      setLoading(false);
      try {
        const { default: Swal } = await import("sweetalert2");
        await Swal.fire({
          icon: "error",
          text: "Something went wrong! Please try again.",
        });
      } catch {
        // Fallback already handled by clearing loading state
      }
    }
  };

  return (
    <div className="relative z-40">
      <div className={`${className} max-w-[500px] rounded-[22px] pt-5 mx-auto`}>
        <div className="text-center">
          <p className="text-4xl md:text-5xl 2xl:text-6xl font-bold text-[#CE2523] leading-none">
            Hurt?
          </p>
          <p className="text-4xl md:text-5xl 2xl:text-6xl font-bold text-[#CE2523] leading-none">
            We Can Help!
          </p>
          <p className="text-[16px] md:text-[20px] font-bold py-3 text-gray-900">
            FREE CONFIDENTIAL CASE EVALUATION
          </p>
          <Link
            href="tel:+18139220228"
            className="text-[#CE2523] font-semibold text-xl xl:text-2xl 2xl:text-3xl mt-2 xl:mt-0 underline flex items-center gap-2 justify-center mb-3"
          >
            <IoCall size="24" aria-hidden="true" /> (813) 922-0228
          </Link>
        </div>

        <div className="rounded-2xl p-2 bg-[#0D3E8A] mt-2 shadow-lg md:shadow-2xl">
          <div className="bg-white p-4 rounded-xl border-4 border-[#1E2538] shadow-2xl">
            <form className="max-w-md mx-auto" onSubmit={handleSubmit} noValidate>
              <div className="grid md:grid-cols-2 md:gap-6">
                <div className="relative z-0 w-full mb-5 group">
                  <input
                    autoComplete="name"
                    type="text"
                    name="name"
                    value={emailForm.name}
                    onChange={handleFieldChange("name")}
                    id={nameId}
                    aria-invalid={Boolean(formErrors.name)}
                    aria-describedby={formErrors.name ? nameErrorId : undefined}
                    className="block py-2.5 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0D3E8A] peer pl-2 active:bg-transparent"
                    placeholder=" "
                    required
                  />
                  <label
                    htmlFor={nameId}
                    className="peer-focus:font-medium absolute text-lg font-medium text-gray-600 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-[#0D3E8A] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-90 peer-focus:-translate-y-6"
                  >
                    Name
                  </label>
                  {formErrors.name && (
                    <span
                      id={nameErrorId}
                      role="alert"
                      className="text-primary text-xs"
                    >
                      {formErrors.name}
                    </span>
                  )}
                </div>

                <div className="relative z-0 w-full mb-5 group">
                  <input
                    autoComplete="tel"
                    type="tel"
                    name="phone"
                    value={emailForm.phone}
                    onChange={handleFieldChange("phone")}
                    id={phoneId}
                    aria-invalid={Boolean(formErrors.phone)}
                    aria-describedby={
                      formErrors.phone ? phoneErrorId : undefined
                    }
                    className="block py-2.5 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0D3E8A] peer"
                    placeholder=" "
                    required
                  />
                  <label
                    htmlFor={phoneId}
                    className="peer-focus:font-medium absolute text-lg font-medium text-gray-600 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-[#0D3E8A] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-90 peer-focus:-translate-y-6"
                  >
                    Phone
                  </label>
                  {formErrors.phone && (
                    <span
                      id={phoneErrorId}
                      role="alert"
                      className="text-primary text-xs"
                    >
                      {formErrors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="relative z-0 w-full mb-5 group">
                <input
                  autoComplete="email"
                  type="email"
                  name="email"
                  value={emailForm.email}
                  onChange={handleFieldChange("email")}
                  id={emailId}
                  aria-invalid={Boolean(formErrors.email)}
                  aria-describedby={formErrors.email ? emailErrorId : undefined}
                  className="block py-2.5 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0D3E8A] peer"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor={emailId}
                  className="peer-focus:font-medium absolute text-lg font-medium text-gray-600 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-[#0D3E8A] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-90 peer-focus:-translate-y-6"
                >
                  Email
                </label>
                {formErrors.email && (
                  <span
                    id={emailErrorId}
                    role="alert"
                    className="text-primary text-xs"
                  >
                    {formErrors.email}
                  </span>
                )}
              </div>

              <div className="relative z-0 w-full mb-5 group">
                <textarea
                  autoComplete="off"
                  id={messageId}
                  rows={2}
                  name="message"
                  value={emailForm.message}
                  onChange={handleFieldChange("message")}
                  aria-invalid={Boolean(formErrors.message)}
                  aria-describedby={
                    formErrors.message ? messageErrorId : undefined
                  }
                  className="block py-2.5 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0D3E8A] peer"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor={messageId}
                  className="peer-focus:font-medium absolute text-lg font-medium text-gray-600 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-[#0D3E8A] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-90 peer-focus:-translate-y-6"
                >
                  How may we help you?
                </label>
                {formErrors.message && (
                  <span
                    id={messageErrorId}
                    role="alert"
                    className="text-primary text-xs"
                  >
                    {formErrors.message}
                  </span>
                )}
              </div>

              <div className="flex justify-center md:justify-start w-full">
                <button
                  type="submit"
                  disabled={loading}
                  className="text-white bg-[#CE2523] hover:bg-[#b51d1b] focus:ring-4 focus:outline-none focus:ring-[#CE2523]/40 font-semibold rounded-lg text-base w-full sm:w-auto px-10 py-3 text-center uppercase tracking-[.3em] mx-auto hover:scale-105 transition duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderForm;
