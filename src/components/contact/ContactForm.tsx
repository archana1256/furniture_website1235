"use client";

import {
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";

import { useSearchParams } from "next/navigation";

import {
  ArrowRight,
  Mail,
  MessageCircle,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import { business } from "../../data/business";

// Enquiry Types

const enquiryTypes = [
  "General Enquiry",
  "Product Enquiry",
  "Request a Quotation",
  "Custom Furniture",
  "Bulk Order Enquiry",
  "Office & Commercial Furniture",
  "Interior Styling",
  "Showroom Visit",
  "Other",
];

// Furniture Categories

const furnitureCategories = [
  "Living Room",
  "Bedroom",
  "Dining Room",
  "Chairs",
  "Tables",
  "Storage",
  "Study & Office",
  "Home Decor",
  "Multiple Categories",
  "Other",
];

// Form Data Interface

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  city: string;
  enquiryType: string;
  category: string;
  product: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<
  Record<keyof ContactFormData, string>
>;

const inputClass =
  "w-full border border-[#ddd6cd] bg-white px-4 py-3.5 text-sm text-[#262521] outline-none transition-colors placeholder:text-[#a39a91] focus:border-[#79583e] focus:ring-1 focus:ring-[#79583e]";

export default function ContactForm() {
  const searchParams = useSearchParams();

  // Read product details from URL

  const productSlug =
    searchParams.get("product") || "";

  const productName =
    searchParams.get("name") ||
    productSlug
      .split("-")
      .filter(Boolean)
      .map(
        (word) =>
          word.charAt(0).toUpperCase() +
          word.slice(1)
      )
      .join(" ");

  // Form State

  const [formData, setFormData] =
    useState<ContactFormData>({
      name: "",
      phone: "",
      email: "",
      city: "",
      enquiryType: productName
        ? "Product Enquiry"
        : "",
      category: "",
      product: productName,
      message: productName
        ? `I would like to know more about ${productName}.`
        : "",
      consent: false,
    });

  const [errors, setErrors] =
    useState<FormErrors>({});

  const [status, setStatus] = useState("");

  const whatsappNumber = business.whatsapp.replace(
    /\D/g,
    ""
  );

  // Handle Input Changes

  function handleChange(
    event: ChangeEvent<
      | HTMLInputElement
      | HTMLTextAreaElement
      | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));

    setStatus("");
  }

  // Form Validation

  function validateForm(
    method: "email" | "whatsapp"
  ) {
    const newErrors: FormErrors = {};

    if (formData.name.trim().length < 2) {
      newErrors.name =
        "Please enter your full name.";
    }

    const phone = formData.phone.replace(
      /\D/g,
      ""
    );

    if (
      !/^[+\d\s()-]+$/.test(formData.phone) ||
      phone.length < 10 ||
      phone.length > 15
    ) {
      newErrors.phone =
        "Please enter a valid phone number.";
    }

    if (
      method === "email" &&
      !formData.email.trim()
    ) {
      newErrors.email =
        "Please enter your email address.";
    } else if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    if (!formData.enquiryType) {
      newErrors.enquiryType =
        "Please select an enquiry type.";
    }

    if (formData.message.trim().length < 10) {
      newErrors.message =
        "Please provide a message of at least 10 characters.";
    }

    if (!formData.consent) {
      newErrors.consent =
        "Please confirm that we may contact you.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Prepare Enquiry Message

  function createMessage() {
    return [
      `Hello ${business.name},`,
      "",
      "I would like to make a furniture enquiry.",
      "",
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Email: ${formData.email.trim() || "Not provided"}`,
      `City: ${formData.city.trim() || "Not provided"}`,
      `Enquiry Type: ${formData.enquiryType}`,
      `Category: ${formData.category || "Not specified"}`,
      `Product: ${formData.product.trim() || "Not specified"}`,
      "",
      "Requirements:",
      formData.message.trim(),
      "",
      "Thank you.",
    ].join("\n");
  }

  // Send Enquiry Through Email

  function handleEmailSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setStatus("");

    if (!validateForm("email")) {
      return;
    }

    if (!business.email) {
      setStatus(
        "The business email address has not been configured yet."
      );

      return;
    }

    const subject = encodeURIComponent(
      `${formData.enquiryType} - ${formData.name}`
    );

    const body = encodeURIComponent(
      createMessage()
    );

    window.location.href =
      `mailto:${business.email}?subject=${subject}&body=${body}`;

    setStatus(
      "Complete and send your enquiry using your email application."
    );
  }

  // Send Enquiry Through WhatsApp

  function handleWhatsAppSubmit() {
    setStatus("");

    if (!validateForm("whatsapp")) {
      return;
    }

    if (!whatsappNumber) {
      setStatus(
        "The business WhatsApp number has not been configured yet."
      );

      return;
    }

    const message = encodeURIComponent(
      createMessage()
    );

    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );

    setStatus(
      "Complete and send your enquiry in WhatsApp."
    );
  }

  return (
    <div className="bg-white px-6 py-8 md:px-10 md:py-12 lg:px-14">

      {/* Form Heading */}

      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
        Let's Start a Conversation
      </p>

      <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
        Send Us an Enquiry
      </h2>

      <p className="mt-4 max-w-xl text-sm leading-7 text-[#77716a]">
        Tell us about your furniture requirements,
        and our team can help you explore the
        available options.
      </p>

      {/* Selected Product Notice */}

      {productName && (

        <div className="mt-6 border-l-4 border-[#79583e] bg-[#f8f6f2] p-4">

          <p className="text-xs font-medium uppercase tracking-wider text-[#79583e]">
            Selected Product
          </p>

          <p className="mt-2 font-serif text-lg text-[#262521]">
            {productName}
          </p>

        </div>

      )}

      {/* Contact Form */}

      <form
        noValidate
        onSubmit={handleEmailSubmit}
        className="mt-8 space-y-6"
      >

        {/* Name & Phone */}

        <div className="grid gap-6 md:grid-cols-2">

          {/* Full Name */}

          <div>

            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-[#332820]"
            >
              Full Name *
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.name)}
              className={inputClass}
            />

            {errors.name && (

              <p className="mt-2 text-xs text-red-600">
                {errors.name}
              </p>

            )}

          </div>

          {/* Phone Number */}

          <div>

            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-[#332820]"
            >
              Phone Number *
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={25}
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              aria-invalid={Boolean(errors.phone)}
              className={inputClass}
            />

            {errors.phone && (

              <p className="mt-2 text-xs text-red-600">
                {errors.phone}
              </p>

            )}

          </div>

        </div>

        {/* Email & City */}

        <div className="grid gap-6 md:grid-cols-2">

          {/* Email */}

          <div>

            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#332820]"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={150}
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
              aria-invalid={Boolean(errors.email)}
              className={inputClass}
            />

            {errors.email && (

              <p className="mt-2 text-xs text-red-600">
                {errors.email}
              </p>

            )}

            <p className="mt-1 text-xs text-[#77716a]">
              Required for email enquiries.
            </p>

          </div>

          {/* City */}

          <div>

            <label
              htmlFor="city"
              className="mb-2 block text-sm font-medium text-[#332820]"
            >
              City
            </label>

            <input
              id="city"
              name="city"
              type="text"
              autoComplete="address-level2"
              maxLength={100}
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter your city"
              className={inputClass}
            />

          </div>

        </div>

        {/* Enquiry Type */}

        <div>

          <label
            htmlFor="enquiryType"
            className="mb-2 block text-sm font-medium text-[#332820]"
          >
            Enquiry Type *
          </label>

          <select
            id="enquiryType"
            name="enquiryType"
            required
            value={formData.enquiryType}
            onChange={handleChange}
            aria-invalid={Boolean(
              errors.enquiryType
            )}
            className={`${inputClass} cursor-pointer`}
          >

            <option value="">
              Select enquiry type
            </option>

            {enquiryTypes.map((type) => (

              <option key={type} value={type}>
                {type}
              </option>

            ))}

          </select>

          {errors.enquiryType && (

            <p className="mt-2 text-xs text-red-600">
              {errors.enquiryType}
            </p>

          )}

        </div>

        {/* Furniture Category */}

        <div>

          <label
            htmlFor="category"
            className="mb-2 block text-sm font-medium text-[#332820]"
          >
            Interested Category
          </label>

          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={`${inputClass} cursor-pointer`}
          >

            <option value="">
              Select furniture category
            </option>

            {furnitureCategories.map(
              (category) => (

                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>

              )
            )}

          </select>

        </div>

        {/* Product Name */}

        <div>

          <label
            htmlFor="product"
            className="mb-2 block text-sm font-medium text-[#332820]"
          >
            Product Name
          </label>

          <input
            id="product"
            name="product"
            type="text"
            maxLength={150}
            value={formData.product}
            onChange={handleChange}
            placeholder="Enter product name, if applicable"
            className={inputClass}
          />

        </div>

        {/* Message */}

        <div>

          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-[#332820]"
          >
            Your Message *
          </label>

          <textarea
            id="message"
            name="message"
            rows={6}
            required
            maxLength={2000}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your furniture requirements, preferred materials, dimensions, budget or any other details..."
            aria-invalid={Boolean(errors.message)}
            className={`${inputClass} min-h-[150px] resize-y`}
          />

          <div className="mt-2 flex justify-between gap-3">

            <div>

              {errors.message && (

                <p className="text-xs text-red-600">
                  {errors.message}
                </p>

              )}

            </div>

            <span className="shrink-0 text-xs text-[#8b8075]">
              {formData.message.length}/2000
            </span>

          </div>

        </div>

        {/* Consent */}

        <div>

          <label className="flex cursor-pointer items-start gap-3">

            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={(event) => {

                setFormData((previous) => ({
                  ...previous,
                  consent: event.target.checked,
                }));

                setErrors((previous) => ({
                  ...previous,
                  consent: undefined,
                }));

              }}
              className="mt-1 h-4 w-4 shrink-0 accent-[#79583e]"
            />

            <span className="text-sm leading-6 text-[#77716a]">
              I agree to be contacted by FurniSpace
              regarding my furniture enquiry.
            </span>

          </label>

          {errors.consent && (

            <p className="mt-2 text-xs text-red-600">
              {errors.consent}
            </p>

          )}

        </div>

        {/* Submission Buttons */}

        <div className="space-y-3 pt-2">

          {/* Email Button */}

          <button
            type="submit"
            disabled={!business.email}
            className="group flex w-full cursor-pointer items-center justify-center gap-3 bg-[#79583e] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#5e412c] disabled:cursor-not-allowed disabled:opacity-50"
          >

            <Mail size={19} />

            Send Enquiry via Email

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />

          </button>

          {/* WhatsApp Button */}

          <button
            type="button"
            onClick={handleWhatsAppSubmit}
            disabled={!whatsappNumber}
            className="flex w-full cursor-pointer items-center justify-center gap-3 border border-[#25834f] bg-white px-6 py-4 text-sm font-semibold text-[#25834f] transition-colors hover:bg-[#eef8f1] disabled:cursor-not-allowed disabled:opacity-50"
          >

            <MessageCircle size={20} />

            Send Enquiry via WhatsApp

          </button>

        </div>

        {/* Status Message */}

        {status && (

          <div
            role="status"
            className="flex items-start gap-3 border border-[#ddd6cd] bg-[#f8f6f2] p-4"
          >

            <AlertCircle
              size={20}
              className="shrink-0 text-[#79583e]"
            />

            <p className="text-sm leading-6 text-[#74685d]">
              {status}
            </p>

          </div>

        )}

        {/* Privacy Information */}

        <div className="flex items-start gap-3 border-t border-[#e5dfd7] pt-5">

          <ShieldCheck
            size={21}
            className="shrink-0 text-[#79583e]"
          />

          <p className="text-xs leading-6 text-[#8b8075]">
            Your enquiry is prepared in your browser.
            This form does not store your information
            in a website database. You choose whether
            to send it through email or WhatsApp.
          </p>

        </div>

      </form>

    </div>
  );
}