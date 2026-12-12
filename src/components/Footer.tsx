import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { BusinessInfo, PageRoute } from '../types/restaurant';
import { sanitizeWhatsAppDigits } from '../utils/orderUtils';

interface FooterProps {
  business: BusinessInfo;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ business, onNavigate }: FooterProps) {
  const whatsappUrl = `https://wa.me/${sanitizeWhatsAppDigits(business.whatsappNumber)}?text=${encodeURIComponent(
    `Hello ${business.name}, I have a question about your menu.`,
  )}`;

  const mapsDirectionUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    business.fullAddress,
  )}`;

  return (
    <footer className="bg-[#171717] text-[#FFF8EF] border-t border-[#FFFFFF]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FFFFFF]/10">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#FFFFFF] mb-3">
              {business.name}
            </h2>
            <p className="text-sm text-[#D6D3CE] leading-relaxed mb-4">
              {business.tagline}
            </p>
            <p className="text-xs text-[#A8A29E] leading-relaxed">
              {business.locationLabel}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F4B942] mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { route: 'home', label: 'Home' },
                  { route: 'menu', label: 'Digital Food Menu' },
                  { route: 'about', label: 'About Our Kitchen' },
                  { route: 'contact', label: 'Contact & Directions' },
                  { route: 'owner', label: 'Owner Studio (Customize)' },
                ] as Array<{ route: PageRoute; label: string }>
              ).map((link) => (
                <li key={link.route}>
                  <a
                    href={`#${link.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="text-[#D6D3CE] hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F4B942] mb-4">Opening Hours</h3>
            <ul className="space-y-3 text-sm text-[#D6D3CE]">
              {business.openingHours.map((slot) => (
                <li key={slot.days} className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#F4B942] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-[#FFFFFF]">{slot.days}</div>
                    <div className="tabular-nums text-[#A8A29E]">{slot.hours}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F4B942] mb-4">Visit &amp; Order</h3>
            <ul className="space-y-3 text-sm text-[#D6D3CE]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F4B942] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={mapsDirectionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {business.addressLine1}
                  <br />
                  {business.addressLine2}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F4B942] shrink-0" aria-hidden="true" />
                <a
                  href={business.phoneHref}
                  className="tabular-nums hover:text-[#FFFFFF] transition-colors"
                >
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#F4B942] shrink-0" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Message on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A8A29E]">
          <p>
            &copy; {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          {business.isDemoContent && (
            <p className="max-w-xl leading-relaxed">
              Demonstration storefront: sample menu items, prices, and illustrative food photographs
              are customizable in the Owner Studio until replaced with your restaurant&apos;s actual
              menu and photography.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
