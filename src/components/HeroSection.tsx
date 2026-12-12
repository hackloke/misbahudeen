import { ArrowRight } from 'lucide-react';
import { HERO_OPEN_STREAMS, HERO_STATS } from '../data/madrasaData';

interface HeroSectionProps {
  onSelectApply: (entryId?: string) => void;
}

export function HeroSection({ onSelectApply }: HeroSectionProps) {
  return (
    <section id="top" className="islamic-pattern-bg text-white relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Arabic Hero Display + English Proposition + CTAs */}
          <div className="lg:col-span-7">
            {/* Arabic Basmalah & Hero Title */}
            <div dir="rtl" lang="ar" className="text-right lg:text-left">
              <p className="font-arabic text-lg sm:text-xl text-[#F5B041] mb-2">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <h1
                className="font-arabic font-bold text-white leading-[1.35]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)' }}
              >
                مَدْرَسَةُ مِصْبَاحِ الدِّينِ الإِسْلَامِيَّةِ — غَانْمُو
              </h1>
              <p className="font-arabic text-base sm:text-lg text-[#F5B041]/95 mt-2.5 leading-relaxed">
                « طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ • خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ »
              </p>
            </div>

            {/* English Headline with Gold Accent */}
            <h2
              className="mt-6 font-bold tracking-tight text-white leading-[1.18]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.55rem)' }}
            >
              Illuminating Hearts &amp; Minds Through{' '}
              <span className="text-[#F5B041]">Sacred Knowledge</span> &amp; Moral Excellence
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-[#D6E5FA] leading-relaxed max-w-2xl">
              Welcome to <strong className="font-semibold text-white">Misbaudeen Islamiy, Ganmo</strong> — a premier
              citadel of Qur’anic recitation and Tajweed, classical Arabic scholarship, sound Islamic jurisprudence
              (Fiqh), and exemplary character building (Tarbiyah) serving families across Ganmo, Amoyo, and Ilorin for
              59 years.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#entry-points"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#0F1E38] bg-[#D9820B] hover:bg-[#EA931B] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Admission Entry Points</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onSelectApply('ibtidaiyyah')}
                className="inline-flex items-center justify-center px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/25 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Apply Online for 2026/2027
              </button>
            </div>
          </div>

          {/* Right Column: Translucent Royal Blue Motto & Open Enrollment Streams Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#163F7A]/75 backdrop-blur-sm border border-white/15 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/15">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-[#F5B041]">
                  Madrasa Motto &amp; Inspiration
                </span>
                <span dir="rtl" lang="ar" className="font-arabic text-base text-[#D6E5FA]">
                  نُورٌ عَلَىٰ نُورٍ
                </span>
              </div>

              <div className="py-5 text-center border-b border-white/15">
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-2xl sm:text-[1.65rem] text-[#F5B041] leading-[1.7]"
                >
                  يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ
                </p>
                <p className="mt-3 text-xs italic text-[#D6E5FA] leading-relaxed">
                  “Allah will raise those who have believed among you and those who were given knowledge, by degrees.” —
                  [Surah Al-Mujadilah 58:11]
                </p>
              </div>

              <div className="pt-5">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#D6E5FA]/80 mb-3">
                  Open Enrollment Streams:
                </p>
                <ul className="space-y-2">
                  {HERO_OPEN_STREAMS.map((stream) => (
                    <li key={stream.id}>
                      <button
                        type="button"
                        onClick={() => onSelectApply(stream.id)}
                        className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[#0D254D]/75 hover:bg-[#0A1D3D] border border-white/10 transition-colors text-left cursor-pointer group"
                      >
                        <span className="text-xs font-medium text-white group-hover:text-[#F5B041] transition-colors">
                          {stream.label}
                        </span>
                        <span className="text-[11px] font-semibold text-[#F5B041] whitespace-nowrap shrink-0">
                          {stream.status}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Stat Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#163F7A]/65 border border-white/15 rounded-xl px-5 py-5 text-center"
            >
              <p className="text-2xl sm:text-3xl font-bold text-[#F5B041] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs text-[#D6E5FA] leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
