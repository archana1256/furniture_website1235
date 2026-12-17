import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Camera,
    Globe,
    MessageCircle,
    ArrowUpRight,
  } from "lucide-react";
  
  import { business } from "../../data/business";
  
  export default function ContactInfo() {
    const whatsappNumber = (business.whatsapp || "").replace(
      /\D/g,
      ""
    );
  
    const fullAddress = [
      business.address,
      business.city,
      business.state,
      business.pincode,
    ]
      .filter(Boolean)
      .join(", ");
  
    const iconClass =
      "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#d6bda5]";
  
    const socialIconClass =
      "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-[#d6bda5] hover:bg-[#79583e]";
  
    return (
      <aside className="relative h-full overflow-hidden bg-[#332820] px-7 py-10 text-white md:px-10 md:py-12">
  
        {/* ================= DECORATIVE BACKGROUND ================= */}
  
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10"
        />
  
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full border border-white/10"
        />
  
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-white/10"
        />
  
        <div className="relative z-10">
  
          {/* ================= HEADING ================= */}
  
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#d6bda5]">
            Get in Touch
          </p>
  
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            We&apos;re Here
            <br />
            to Help.
          </h2>
  
          <p className="mt-5 text-sm leading-7 text-white/70">
            Whether you are looking for a single piece
            of furniture or furnishing an entire space,
            our team is here to assist you.
          </p>
  
          {/* ================= CONTACT DETAILS ================= */}
  
          <div className="mt-12 space-y-9">
  
            {/* Showroom Address */}
  
            <div className="flex items-start gap-4">
  
              <div className={iconClass}>
                <MapPin size={22} strokeWidth={1.5} />
              </div>
  
              <div className="min-w-0">
  
                <h3 className="font-medium">
                  Showroom Address
                </h3>
  
                <p className="mt-2 text-sm leading-6 text-white/65">
                  {fullAddress ||
                    "Showroom address will be updated soon."}
                </p>
  
                {business.googleMapsUrl && (
                  <a
                    href={business.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm text-[#d6bda5] hover:underline"
                  >
                    Get Directions
                    <ArrowUpRight size={14} />
                  </a>
                )}
  
              </div>
  
            </div>
  
            {/* Phone Number */}
  
            <div className="flex items-start gap-4">
  
              <div className={iconClass}>
                <Phone size={21} strokeWidth={1.5} />
              </div>
  
              <div className="min-w-0">
  
                <h3 className="font-medium">
                  Phone Number
                </h3>
  
                {business.phone ? (
                  <a
                    href={`tel:${business.phone}`}
                    className="mt-2 block text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {business.phone}
                  </a>
                ) : (
                  <p className="mt-2 text-sm text-white/65">
                    Contact number coming soon.
                  </p>
                )}
  
              </div>
  
            </div>
  
            {/* Email Address */}
  
            <div className="flex items-start gap-4">
  
              <div className={iconClass}>
                <Mail size={21} strokeWidth={1.5} />
              </div>
  
              <div className="min-w-0">
  
                <h3 className="font-medium">
                  Email Address
                </h3>
  
                {business.email ? (
                  <a
                    href={`mailto:${business.email}`}
                    className="mt-2 block break-all text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {business.email}
                  </a>
                ) : (
                  <p className="mt-2 text-sm text-white/65">
                    Email address coming soon.
                  </p>
                )}
  
              </div>
  
            </div>
  
            {/* WhatsApp */}
  
            <div className="flex items-start gap-4">
  
              <div className={iconClass}>
                <MessageCircle
                  size={22}
                  strokeWidth={1.5}
                />
              </div>
  
              <div className="min-w-0">
  
                <h3 className="font-medium">
                  WhatsApp
                </h3>
  
                <p className="mt-2 text-sm leading-6 text-white/65">
                  Connect with us for furniture enquiries
                  and product information.
                </p>
  
                {whatsappNumber && (
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm text-[#d6bda5] hover:underline"
                  >
                    Start a Conversation
                    <ArrowUpRight size={14} />
                  </a>
                )}
  
              </div>
  
            </div>
  
            {/* Opening Hours */}
  
            <div className="flex items-start gap-4">
  
              <div className={iconClass}>
                <Clock size={22} strokeWidth={1.5} />
              </div>
  
              <div className="min-w-0">
  
                <h3 className="font-medium">
                  Opening Hours
                </h3>
  
                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-white/65">
                  {business.openingHours ||
                    "Showroom timings coming soon."}
                </p>
  
              </div>
  
            </div>
  
          </div>
  
          {/* ================= SOCIAL MEDIA ================= */}
  
          {Boolean(
            business.instagram ||
            business.facebook ||
            whatsappNumber
          ) && (
  
            <div className="mt-12 border-t border-white/15 pt-8">
  
              <p className="mb-5 text-sm font-medium">
                Follow &amp; Connect With Us
              </p>
  
              <div className="flex flex-wrap gap-3">
  
                {/* Instagram */}
  
                {business.instagram && (
                  <a
                    href={business.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                    className={socialIconClass}
                  >
                    <Camera size={19} />
                  </a>
                )}
  
                {/* Facebook */}
  
                {business.facebook && (
                  <a
                    href={business.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    title="Facebook"
                    className={socialIconClass}
                  >
                    <Globe size={19} />
                  </a>
                )}
  
                {/* WhatsApp */}
  
                {whatsappNumber && (
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                    className={socialIconClass}
                  >
                    <MessageCircle size={19} />
                  </a>
                )}
  
              </div>
  
            </div>
  
          )}
  
        </div>
  
      </aside>
    );
  }