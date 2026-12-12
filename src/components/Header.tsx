import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MASJID_SALAH_TIMES } from '../data/madrasaData';

interface HeaderProps {
  onSelectApply: (entryId?: string) => void;
  onOpenPortal: () => void;
}

const NAV_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Entry Points', href: '#entry-points' },
  { label: 'Timetable & Fees', href: '#schedule-fees' },
  { label: 'Campus Life', href: '#campus' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onSelectApply, onOpenPortal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Deep Royal Blue Operational & Masjid Salah Strip */}
      <div className="bg-[#0A1D3D] text-[#D6E5FA] text-[11px] sm:text-xs border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-semibold text-[#F5B041]">2026/2027 (1447/1448 AH) Admissions Open</span>
            <span aria-hidden="true" className="text-white/40">|</span>
            <span>Ganmo, Ifelodun LGA, Kwara State</span>
          </div>

          <div className="hidden lg:flex items-center gap-x-3 tabular-nums text-[#D6E5FA]/90">
            <span className="font-semibold text-[#F5B041]">Masjid Salah:</span>
            {MASJID_SALAH_TIMES.map((p, idx) => (
              <span key={p.name} className="whitespace-nowrap">
                <span className="text-white/75">{p.name}</span>{' '}
                <strong className="font-semibold text-white">{p.time}</strong>
                {idx < MASJID_SALAH_TIMES.length - 1 && (
                  <span aria-hidden="true" className="ml-3 text-white/25">·</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Sticky White Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#D9E4F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <span className="w-9 h-9 rounded-full bg-[#123468] text-[#F5B041] flex items-center justify-center shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2.5L14.8 7.6L20.5 7.6L17.6 12L20.5 16.4L14.8 16.4L12 21.5L9.2 16.4L3.5 16.4L6.4 12L3.5 7.6L9.2 7.6L12 2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="12" cy="12" r="2.2" fill="currentColor" />
              </svg>
            </span>
            <span className="font-semibold text-[15px] sm:text-base tracking-tight text-[#123468] group-hover:text-[#1B498C] transition-colors">
              Misbaudeen Islamiy
            </span>
          </a>

          {/* Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#4A5D7A]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#123468] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenPortal}
              className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-[#123468] bg-white border border-[#123468]/30 hover:bg-[#EBF2FC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Parent / Student Portal
            </button>
            <button
              type="button"
              onClick={() => onSelectApply('ibtidaiyyah')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#123468] hover:bg-[#0A1D3D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Enroll Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-[#123468] border border-[#D9E4F2] rounded-lg hover:bg-[#F4F8FD] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[#D9E4F2] bg-white px-5 py-4">
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-sm font-medium text-[#0F1E38] border-b border-[#D9E4F2]/70 hover:text-[#123468]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPortal();
                  }}
                  className="py-2.5 px-4 text-xs font-semibold text-[#123468] border border-[#123468]/30 rounded-lg cursor-pointer"
                >
                  Parent / Student Portal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSelectApply('ibtidaiyyah');
                  }}
                  className="py-2.5 px-4 text-xs font-semibold text-white bg-[#123468] rounded-lg cursor-pointer"
                >
                  Enroll Now
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
