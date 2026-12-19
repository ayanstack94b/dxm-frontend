"use client";

import { useState } from "react";
import { FiArrowUpRight, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import api from "../../../lib/api";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  category: "general",
  subject: "",
  message: "",
  website: "",
};

const enquiryCategories = [
  { value: "general", label: "General Enquiry" },
  { value: "event_ticketing", label: "Event / Ticketing Enquiry" },
  { value: "band_booking", label: "Band Booking" },
  { value: "partnerships", label: "Partnership / Collaboration" },
  { value: "press_media", label: "Press / Media" },
  { value: "other", label: "Other" },
];

export default function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (feedback.message) {
      setFeedback({ type: "", message: "" });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      await api("/contact-enquiries", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      setFormData(initialFormData);

      setFeedback({
        type: "success",
        message:
          "Your enquiry has been submitted successfully. Thank you for contacting DXM India.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error.message ||
          "Something went wrong while submitting your enquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    "mt-2 w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-[#8C2045] focus:ring-1 focus:ring-[#8C2045]/40 disabled:cursor-not-allowed disabled:opacity-50";

  const labelClasses =
    "text-xs font-semibold uppercase tracking-wider text-white/75";

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="relative w-full scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 md:px-12 lg:px-16 xl:px-20"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Left Content */}
        <div className="max-w-md">
          <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            <span className="h-px w-8 bg-[#C2184B]" />
            Send An Enquiry
          </span>

          <h2
            id="contact-form-heading"
            className="text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            GOT SOMETHING
            <span className="block text-[#C2184B]">IN MIND?</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-white/65 sm:text-base">
            Tell us what you&lsquo;re looking for. Whether it&apos;s an event
            enquiry, booking request or potential collaboration, send us a
            message and our team will get back to you.
          </p>

          <div className="mt-8 border-l-2 border-[#8C2045] pl-5">
            <p className="text-sm font-semibold uppercase tracking-wider text-white">
              DXM India
            </p>
            <p className="mt-2 text-sm leading-6 text-white/55">
              Building connections across India&apos;s underground metal scene.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-card rounded-2xl border border-white/10 p-5 sm:p-8 lg:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Honeypot field */}
            <div
              className="absolute -left-[9999px] h-px w-px overflow-hidden"
              aria-hidden="true"
            >
              <label htmlFor="contact-website">Leave this field empty</label>

              <input
                id="contact-website"
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="new-password"
                readOnly
                aria-hidden="true"
              />
            </div>

            {/* Name and Email */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClasses}>
                  Full Name <span className="text-[#C2184B]">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  maxLength={100}
                  className={inputClasses}
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClasses}>
                  Email Address <span className="text-[#C2184B]">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  autoComplete="email"
                  maxLength={254}
                  className={inputClasses}
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Phone and Category */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-phone" className={labelClasses}>
                  Phone Number{" "}
                  <span className="font-normal text-white/40">(Optional)</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  autoComplete="tel"
                  maxLength={20}
                  className={inputClasses}
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="contact-category" className={labelClasses}>
                  Enquiry Type <span className="text-[#C2184B]">*</span>
                </label>
                <select
                  id="contact-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={`${inputClasses} cursor-pointer`}
                  required
                  disabled={isSubmitting}
                >
                  {enquiryCategories.map((category) => (
                    <option
                      key={category.value}
                      value={category.value}
                      className="bg-[#151010] text-white"
                    >
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="contact-subject" className={labelClasses}>
                Subject <span className="text-[#C2184B]">*</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is your enquiry about?"
                maxLength={150}
                className={inputClasses}
                required
                disabled={isSubmitting}
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className={labelClasses}>
                Your Message <span className="text-[#C2184B]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us a little more about your enquiry..."
                rows={6}
                maxLength={5000}
                className={`${inputClasses} resize-y`}
                required
                disabled={isSubmitting}
              />
              <p className="mt-2 text-right text-xs text-white/40">
                {formData.message.length}/5000 characters
              </p>
            </div>

            {/* Feedback */}
            {feedback.message && (
              <div
                role={feedback.type === "success" ? "status" : "alert"}
                aria-live="polite"
                className={`flex items-start gap-3 rounded-lg border p-4 text-sm leading-6 ${
                  feedback.type === "success"
                    ? "border-green-500/30 bg-green-500/10 text-green-300"
                    : "border-red-500/30 bg-red-500/10 text-red-300"
                }`}
              >
                {feedback.type === "success" ? (
                  <FiCheckCircle className="mt-1 shrink-0" size={18} />
                ) : (
                  <FiAlertCircle className="mt-1 shrink-0" size={18} />
                )}

                <p>{feedback.message}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="group main-cta inline-flex min-h-12 w-full items-center justify-center gap-3 px-7 py-3 text-sm font-bold uppercase tracking-wider text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? "Sending Enquiry..." : "Submit Enquiry"}

              {!isSubmitting && (
                <FiArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              )}
            </button>

            <p className="text-xs leading-5 text-white/40">
              Fields marked with * are required. Your information will only be
              used to respond to your enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
