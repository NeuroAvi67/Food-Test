import { useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { ContactFormValues, RestaurantConfig } from '../types/restaurant';
import { sanitizeWhatsAppDigits, validateContactForm } from '../utils/orderUtils';
import { RestaurantMap } from './RestaurantMap';

interface ContactPageProps {
  config: RestaurantConfig;
  quotaExceeded: boolean;
}

export function ContactPage({ config, quotaExceeded }: ContactPageProps) {
  const { business } = config;

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    subject: 'Table / Catering Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<'name' | 'email' | 'phone' | 'message', string>>
  >({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<ContactFormValues | null>(null);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    business.fullAddress,
  )}`;

  const whatsappDirectUrl = `https://wa.me/${sanitizeWhatsAppDigits(
    business.whatsappNumber,
  )}?text=${encodeURIComponent(
    `Hello ${business.name}, I would like to get in touch regarding your restaurant.`,
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(values);
    setErrors(result.errors);
    if (!result.isValid) {
      return;
    }
    setSubmittedEnquiry(values);
  };

  const whatsappSubmittedUrl = submittedEnquiry
    ? `https://wa.me/${sanitizeWhatsAppDigits(business.whatsappNumber)}?text=${encodeURIComponent(
        `Hello ${business.name},\nName: ${submittedEnquiry.name}\nEmail: ${submittedEnquiry.email}\nSubject: ${submittedEnquiry.subject}\nMessage: ${submittedEnquiry.message}`,
      )}`
    : whatsappDirectUrl;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Page Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C23B2A] mb-1.5">
          Get In Touch
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#171717] mb-3">
          Visit, Call, or Message Us
        </h1>
        <p className="text-base text-[#525252]">
          Reach out for dine-in availability, takeaway questions, catering requests, or directions
          to our kitchen.
        </p>
      </div>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Details + Map */}
        <div className="lg:col-span-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={business.phoneHref}
              className="p-5 rounded-xl bg-[#FFFFFF] border border-[#171717]/10 hover:border-[#D94A38] transition-colors flex items-start gap-3.5"
            >
              <Phone className="w-5 h-5 text-[#D94A38] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs font-semibold text-[#6B6661]">Call Us Directly</div>
                <div className="text-base font-semibold text-[#171717] tabular-nums mt-0.5">
                  {business.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl bg-[#FFFFFF] border border-[#171717]/10 hover:border-[#D94A38] transition-colors flex items-start gap-3.5"
            >
              <MessageCircle
                className="w-5 h-5 text-[#D94A38] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <div className="text-xs font-semibold text-[#6B6661]">WhatsApp Kitchen</div>
                <div className="text-base font-semibold text-[#171717] mt-0.5">
                  Start WhatsApp Chat
                </div>
              </div>
            </a>
          </div>

          <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#171717]/10 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#D94A38] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-[#171717]">Restaurant Address</h2>
                <p className="text-sm text-[#525252] mt-0.5">{business.fullAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#171717]/8">
              <Clock className="w-5 h-5 text-[#D94A38] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-[#171717]">Opening Hours</h2>
                <ul className="mt-1 space-y-1 text-sm text-[#525252]">
                  {business.openingHours.map((slot) => (
                    <li key={slot.days} className="tabular-nums">
                      <span className="font-medium text-[#171717]">{slot.days}:</span> {slot.hours}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#171717] hover:bg-[#2E2E2E] text-[#FFFFFF] text-sm font-semibold transition-colors"
              >
                <span>Get Google Maps Directions</span>
                <ExternalLink className="w-4 h-4 text-[#F4B942]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <RestaurantMap business={business} quotaExceeded={quotaExceeded} />
        </div>

        {/* Right Column: Validated Contact Form */}
        <div className="lg:col-span-6 bg-[#FFFFFF] rounded-2xl border border-[#171717]/10 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-[#171717] mb-2">
            Send an Enquiry
          </h2>
          <p className="text-sm text-[#525252] mb-6">
            Have a dietary question, group booking request, or catering enquiry? Fill in the form
            below and we will prepare your message.
          </p>

          {submittedEnquiry ? (
            <div
              role="status"
              className="p-6 rounded-xl bg-[#FFF8EF] border border-[#171717]/15 space-y-4"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#2E7D32] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#171717]">
                    Enquiry Ready, {submittedEnquiry.name}
                  </h3>
                  <p className="text-sm text-[#525252] mt-1">
                    Your details have been validated. For the fastest reply from our restaurant
                    team, forward this enquiry directly on WhatsApp or call {business.phoneDisplay}.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappSubmittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D94A38] hover:bg-[#C23B2A] text-[#FFFFFF] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedEnquiry(null);
                    setValues({
                      name: '',
                      email: '',
                      phone: '',
                      subject: 'Table / Catering Enquiry',
                      message: '',
                    });
                  }}
                  className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#171717]/20 text-sm font-semibold text-[#171717] hover:bg-[#171717]/5 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium mb-1">
                  Full Name <span className="text-[#C23B2A]">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={values.name}
                  onChange={(e) => {
                    setValues((p) => ({ ...p, name: e.target.value }));
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8EF]/50 border border-[#171717]/20 text-sm focus:outline-none focus:border-[#D94A38]"
                />
                {errors.name && <p className="mt-1 text-xs text-[#C23B2A]">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium mb-1">
                    Email Address <span className="text-[#C23B2A]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((p) => ({ ...p, email: e.target.value }));
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8EF]/50 border border-[#171717]/20 text-sm focus:outline-none focus:border-[#D94A38]"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#C23B2A]">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium mb-1">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => {
                      setValues((p) => ({ ...p, phone: e.target.value }));
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="(555) 123-4567"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8EF]/50 border border-[#171717]/20 text-sm focus:outline-none focus:border-[#D94A38]"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-[#C23B2A]">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium mb-1">
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={values.subject}
                  onChange={(e) => setValues((p) => ({ ...p, subject: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8EF]/50 border border-[#171717]/20 text-sm focus:outline-none focus:border-[#D94A38]"
                >
                  <option value="Table / Catering Enquiry">Table / Catering Enquiry</option>
                  <option value="Menu & Dietary Question">Menu &amp; Dietary Question</option>
                  <option value="Large Group Takeaway">Large Group Takeaway</option>
                  <option value="Feedback">Guest Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium mb-1">
                  Message <span className="text-[#C23B2A]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => {
                    setValues((p) => ({ ...p, message: e.target.value }));
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Share your preferred date, guest count, or question..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8EF]/50 border border-[#171717]/20 text-sm focus:outline-none focus:border-[#D94A38]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#C23B2A]">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] px-5 py-3 rounded-lg bg-[#D94A38] hover:bg-[#C23B2A] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
              >
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
