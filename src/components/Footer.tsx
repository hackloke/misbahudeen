import { CONTACT_PHONES } from '../data/madrasaData';

interface FooterProps {
  onSelectApply: (entryId: string) => void;
  onOpenPortal: () => void;
}

export function Footer({ onSelectApply, onOpenPortal }: FooterProps) {
  return (
    <footer className="bg-[#0A1D3D] text-[#C4D9F4] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand & Mission */}
          <div className="lg:col-span-4">
            <p dir="rtl" lang="ar" className="font-arabic text-2xl text-[#F5B041] leading-snug">
              مَدْرَسَةُ مِصْبَاحِ الدِّينِ الإِسْلَامِيَّةِ — غاما
            </p>
            <p className="mt-1 text-base font-bold text-white">Misbaudeen Islamiy, Ganmo</p>
            <p className="mt-2.5 text-xs text-[#9CBBE3] leading-relaxed max-w-xs">
              Dedicated to nurturing upright Muslims grounded in the Qur’an, Sunnah, classical Arabic, and beneficial
              service to humanity — 59 years of scholarship in Ganmo.
            </p>
          </div>

          {/* Admission Tracks */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold tracking-wider uppercase text-white mb-3.5">
              Admission Tracks
            </h3>
            <ul className="space-y-2 text-xs text-[#9CBBE3]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectApply('rawdah')}
                  className="hover:text-[#F5B041] transition-colors cursor-pointer"
                >
                  Rawdah &amp; Tahdeeri (Ages 3–5)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectApply('ibtidaiyyah')}
                  className="hover:text-[#F5B041] transition-colors cursor-pointer"
                >
                  Al-Ibtida’iyyah (Ages 6–11)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectApply('idadiyyah')}
                  className="hover:text-[#F5B041] transition-colors cursor-pointer"
                >
                  Al-I’dadiyyah (₦3,500 / Term)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectApply('thanawiyyah')}
                  className="hover:text-[#F5B041] transition-colors cursor-pointer"
                >
                  Ath-Thanawiyyah (₦5,000 / Term)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectApply('transfer-direct')}
                  className="hover:text-[#F5B041] transition-colors cursor-pointer"
                >
                  Direct Transfer Placement
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectApply('alumni-scholarship')}
                  className="hover:text-[#F5B041] transition-colors cursor-pointer"
                >
                  Alumni-Sponsored Scholarship
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-wider uppercase text-white mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs text-[#9CBBE3]">
              <li>
                <a href="#about" className="hover:text-[#F5B041] transition-colors">
                  Mudir’s Welcome &amp; Vision
                </a>
              </li>
              <li>
                <a href="#curriculum" className="hover:text-[#F5B041] transition-colors">
                  Curriculum &amp; Departments
                </a>
              </li>
              <li>
                <a href="#schedule-fees" className="hover:text-[#F5B041] transition-colors">
                  Daily Timetables &amp; Fees
                </a>
              </li>
              <li>
                <a href="#admission-form" className="hover:text-[#F5B041] transition-colors">
                  Online Admission Form
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="hover:text-[#F5B041] transition-colors cursor-pointer"
                >
                  Parent &amp; Student Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Office Hours & Contact Person */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold tracking-wider uppercase text-white mb-3.5">
              Office Hours &amp; Contact
            </h3>
            <ul className="space-y-1.5 text-xs text-[#9CBBE3] tabular-nums">
              <li>Mon – Thu: 8:30 AM – 6:30 PM</li>
              <li>Friday: 8:30 AM – 12:30 PM (Jumu’ah)</li>
              <li>Saturday: 9:00 AM – 2:00 PM (Screening)</li>
              <li>Sunday: 9:00 AM – 1:15 PM (Youth Class)</li>
              <li className="pt-2 font-semibold text-[#F5B041]">{CONTACT_PHONES}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Quranic Supplication */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#82A6D6]">
          <p>© {new Date().getFullYear()} Misbaudeen Islamiy, Ganmo (Kwara State, Nigeria). All Rights Reserved.</p>
          <p dir="rtl" lang="ar" className="font-arabic text-base text-[#F5B041]">
            وَقُل رَّبِّ زِدْنِي عِلْمًا
          </p>
        </div>
      </div>
    </footer>
  );
}
