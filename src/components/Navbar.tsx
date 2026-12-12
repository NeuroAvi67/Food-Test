import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { PageRoute } from '../types/restaurant';

interface NavbarProps {
  brandName: string;
  activeRoute: PageRoute;
  cartCount: number;
  onNavigate: (route: PageRoute) => void;
  onOpenCart: () => void;
}

const NAV_LINKS: Array<{ route: PageRoute; label: string }> = [
  { route: 'home', label: 'Home' },
  { route: 'menu', label: 'Menu' },
  { route: 'about', label: 'About' },
  { route: 'contact', label: 'Contact' },
];

export function Navbar({
  brandName,
  activeRoute,
  cartCount,
  onNavigate,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8EF]/95 backdrop-blur-sm border-b border-[#171717]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#171717] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94A38] rounded-sm"
        >
          {brandName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94A38] ${
                  isActive
                    ? 'text-[#171717] border-[#D94A38]'
                    : 'text-[#525252] border-transparent hover:text-[#171717] hover:border-[#171717]/30'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + mobile menu trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open order summary (${cartCount} items)`}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#171717] text-[#FFFFFF] text-sm font-semibold hover:bg-[#2E2E2E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94A38]"
          >
            <ShoppingBag className="w-4 h-4 text-[#F4B942]" aria-hidden="true" />
            <span>Order</span>
            <span className="tabular-nums text-[#F4B942]">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#171717]/15 text-[#171717] hover:bg-[#171717]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#171717]/10 bg-[#FFF8EF] px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#171717] text-[#FFFFFF]'
                    : 'text-[#171717] hover:bg-[#171717]/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
