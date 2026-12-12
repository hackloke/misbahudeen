import { useState } from 'react';
import {
  ABOUT_PILLARS,
  CURRICULUM_DEPARTMENTS,
  MADRASA_IMAGES,
} from '../data/madrasaData';
import { ResilientImage } from './ResilientImage';

export function AboutAndCurriculumSection() {
  const [activeDeptId, setActiveDeptId] = useState(CURRICULUM_DEPARTMENTS[0].id);
  const activeDept =
    CURRICULUM_DEPARTMENTS.find((d) => d.id === activeDeptId) ?? CURRICULUM_DEPARTMENTS[0];

  return (
    <>
      {/* ABOUT US & MUDIR'S MESSAGE SECTION */}
      <section id="about" className="py-16 lg:py-20 bg-white border-b border-[#D9E4F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Tall Royal Blue Campus & Mudir's Message Card */}
            <div className="lg:col-span-5 flex flex-col rounded-2xl overflow-hidden bg-[#123468] text-white border border-[#123468]">
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <ResilientImage
                  src={MADRASA_IMAGES.courtyard}
                  alt="Misbaudeen Islamiy Campus courtyard and colonnade in Ganmo, Kwara State"
                  className="h-full"
                  imgClassName="w-full h-full object-cover"
                  fallbackTitle="Misbaudeen Islamiy Campus"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123468] via-[#123468]/60 to-[#123468]/25 flex flex-col items-center justify-center text-center p-6">
                  <p className="text-lg sm:text-xl font-bold text-white leading-snug drop-shadow-sm">
                    Misbaudeen Islamiy Campus
                  </p>
                  <p className="text-xs font-medium text-[#F5B041] mt-1">
                    Ganmo, Kwara State
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-[#0D254D]">
                <div>
                  <p dir="rtl" lang="ar" className="font-arabic text-xl text-[#F5B041] text-right mb-2">
                    كَلِمَةُ مُدِيرِ المَدْرَسَةِ
                  </p>
                  <h3 className="text-base font-bold text-white">
                    Message from the Mudir (Director)
                  </h3>
                  <blockquote className="mt-3 text-xs sm:text-[13px] text-[#D6E5FA] italic leading-relaxed">
                    “Our mission at Misbaudeen Islamiy, Ganmo is to nurture a generation whose hearts are anchored in the
                    Book of Allah, whose tongues are eloquent in the language of the Qur’an, and whose character
                    reflects the mercy and integrity of Prophet Muhammad (ﷺ).”
                  </blockquote>
                </div>

                <div className="mt-6 pt-4 border-t border-white/15">
                  <p className="text-xs font-bold text-[#F5B041]">
                    Fadheelatus-Shaykh Dr. Abdulrahman Al-Ganmawi
                  </p>
                  <p className="text-[11px] text-[#B0CBEB] mt-0.5">
                    Founder &amp; Mudir, Misbaudeen Islamiy
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: About Narrative + 2x2 Pillar Cards */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#123468]">
                  About Our Citadel of Learning
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-[#0F1E38] leading-tight">
                  A Beacon (<span className="text-[#123468]">Misbah</span>) of Authentic Islamic Education in Ganmo
                </h2>
                <p className="mt-4 text-sm sm:text-[15px] text-[#4A5D7A] leading-relaxed">
                  Founded to serve the growing Muslim community in Ganmo and its environs along the Ilorin–Ajase-Ipo
                  corridor, <strong className="font-semibold text-[#0F1E38]">Misbaudeen Islamiy</strong> bridges
                  timeless classical Islamic scholarship with structured, modern pedagogical methods. Whether your child
                  attends a conventional primary/secondary school in the morning or enrols in our full-time I’dadiyyah
                  and Thanawiyyah streams, our multi-track timetable accommodates every learner.
                </p>
              </div>

              {/* 2x2 Pillar Grid */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-xl bg-[#F7FAFE] border border-[#D9E4F2] hover:border-[#123468]/40 transition-colors"
                  >
                    <p
                      dir="rtl"
                      lang="ar"
                      className={`font-arabic text-lg font-bold ${
                        pillar.accent === 'amber' ? 'text-[#D9820B]' : 'text-[#123468]'
                      }`}
                    >
                      {pillar.arabic}
                    </p>
                    <h3 className="mt-1.5 text-sm font-bold text-[#0F1E38]">{pillar.title}</h3>
                    <p className="mt-1.5 text-xs text-[#4A5D7A] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE MADRASA CURRICULUM SECTION */}
      <section id="curriculum" className="py-16 lg:py-20 bg-[#F4F8FD] border-b border-[#D9E4F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Centered Heading */}
          <div className="text-center max-w-2xl mx-auto">
            <p dir="rtl" lang="ar" className="font-arabic text-xl sm:text-2xl text-[#123468]">
              المَنَاهِجُ الدِّرَاسِيَّةُ وَالأَقْسَامُ العِلْمِيَّةُ
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0F1E38]">
              Comprehensive Madrasa Curriculum
            </h2>
            <p className="mt-2.5 text-sm text-[#4A5D7A]">
              Explore the core academic departments taught across our Rawdah, Ibtida’iyyah, I’dadiyyah, and
              Thanawiyyah divisions.
            </p>
          </div>

          {/* Interactive Department Tabs */}
          <div
            role="tablist"
            aria-label="Madrasa Curriculum Departments"
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            {CURRICULUM_DEPARTMENTS.map((dept) => {
              const isActive = dept.id === activeDept.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveDeptId(dept.id)}
                  className={`px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#123468] text-white border-[#123468]'
                      : 'bg-white text-[#4A5D7A] border-[#C9D8EC] hover:border-[#123468]/45 hover:text-[#123468]'
                  }`}
                >
                  {dept.tabLabel}
                </button>
              );
            })}
          </div>

          {/* 3-Column Progression Cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeDept.cards.map((card) => (
              <article
                key={card.title}
                className="bg-white rounded-xl border border-[#D9E4F2] p-6 flex flex-col justify-between"
              >
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      card.tierColor === 'amber' ? 'text-[#D9820B]' : 'text-[#123468]'
                    }`}
                  >
                    {card.tier}
                  </p>
                  <h3 className="mt-2 text-base font-bold text-[#0F1E38] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#4A5D7A] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#D9E4F2] text-[11px] text-[#4A5D7A]">
                  <span className="font-semibold text-[#0F1E38]">Core Texts:</span> {card.texts}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
