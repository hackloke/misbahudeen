import { useState } from 'react';
import { Check } from 'lucide-react';
import { SCHEDULES, TUITION_PLANS } from '../data/madrasaData';

interface ScheduleAndFeesSectionProps {
  onSelectApply: (entryId: string) => void;
}

type ScheduleKey = 'afternoon' | 'fulltime' | 'weekend';

export function ScheduleAndFeesSection({ onSelectApply }: ScheduleAndFeesSectionProps) {
  const [activeSchedule, setActiveSchedule] = useState<ScheduleKey>('afternoon');

  return (
    <div id="schedule-fees">
      {/* DAILY MADRASA SCHEDULE SECTION */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E2E8E4]">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#11241C]">
              Daily Madrasa Schedule
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#52635B]">
              Switch between our three structured schedules designed to harmonize with conventional schooling and work
              commitments.
            </p>
          </div>

          {/* Centered Schedule Switch Tabs */}
          <div
            role="tablist"
            aria-label="Daily Madrasa Schedule Tracks"
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
          >
            {(
              [
                { id: 'afternoon', label: 'Weekday Afternoon (Islamiyyah)' },
                { id: 'fulltime', label: "I'dadiyyah & Thanawiyyah (Full-Time)" },
                { id: 'weekend', label: 'Weekend Youth Classes (Sat–Sun)' },
              ] as const
            ).map((tab) => {
              const isActive = activeSchedule === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSchedule(tab.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0B3B2B] text-white border-[#0B3B2B]'
                      : 'bg-[#F5F7F5] text-[#52635B] border-[#E2E8E4] hover:border-[#0B3B2B]/40 hover:text-[#0B3B2B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Crisp Emerald-Header Schedule Table */}
          <div className="mt-8 overflow-x-auto rounded-xl border border-[#E2E8E4]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0B3B2B] text-white text-[11px] font-semibold tracking-wider uppercase">
                  <th className="py-3.5 px-5 whitespace-nowrap">Time Slot</th>
                  <th className="py-3.5 px-5 whitespace-nowrap">Activity / Subject Block</th>
                  <th className="py-3.5 px-5">Focus &amp; Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8E4] text-xs sm:text-sm bg-white">
                {SCHEDULES[activeSchedule].map((row, idx) => (
                  <tr
                    key={row.timeSlot + row.subjectBlock}
                    className={idx % 2 === 1 ? 'bg-[#F8FAF8]' : 'bg-white'}
                  >
                    <td className="py-4 px-5 font-semibold text-[#0B3B2B] tabular-nums whitespace-nowrap">
                      {row.timeSlot}
                    </td>
                    <td className="py-4 px-5 font-semibold text-[#11241C]">
                      {row.subjectBlock}
                    </td>
                    <td className="py-4 px-5 text-[#52635B]">{row.focusNotes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* AFFORDABLE TERMLY TUITION & FEES SECTION */}
      <section className="py-16 lg:py-20 bg-[#F5F7F5] border-b border-[#E2E8E4]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#11241C]">
              Affordable Termly Tuition &amp; Fees
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#52635B]">
              Subsidized community-friendly fees—₦3,500 per term for I’dadiyyah and ₦5,000 per term for
              Thanawiyyah—backed by Alumni-sponsored scholarships.
            </p>
          </div>

          {/* 3-Column Tuition Cards Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TUITION_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-shadow ${
                  plan.featured
                    ? 'bg-[#0B3B2B] text-white border border-[#0B3B2B] shadow-lg md:-my-2'
                    : 'bg-white text-[#11241C] border border-[#E2E8E4]'
                }`}
              >
                <div>
                  <p
                    className={`text-[10px] font-bold tracking-wider uppercase ${
                      plan.featured ? 'text-[#F5B041]' : 'text-[#52635B]'
                    }`}
                  >
                    {plan.kicker}
                  </p>
                  <h3
                    className={`mt-1.5 text-lg font-bold ${
                      plan.featured ? 'text-white' : 'text-[#11241C]'
                    }`}
                  >
                    {plan.title}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span
                      className={`text-2xl sm:text-3xl font-bold tabular-nums ${
                        plan.featured ? 'text-[#F5B041]' : 'text-[#0B3B2B]'
                      }`}
                    >
                      {plan.priceDisplay}
                    </span>
                    <span
                      className={`text-xs ${
                        plan.featured ? 'text-[#D7E6DF]' : 'text-[#52635B]'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <ul
                    className={`mt-6 pt-5 border-t space-y-2.5 text-xs ${
                      plan.featured
                        ? 'border-white/15 text-[#D7E6DF]'
                        : 'border-[#E2E8E4] text-[#52635B]'
                    }`}
                  >
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            plan.featured ? 'text-[#F5B041]' : 'text-[#0B3B2B]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectApply(plan.targetEntryId)}
                  className={`mt-7 w-full py-2.5 px-4 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    plan.featured
                      ? 'bg-[#D9820B] hover:bg-[#EA931B] text-[#11241C]'
                      : 'bg-[#ECF4F0] hover:bg-[#0B3B2B] text-[#0B3B2B] hover:text-white'
                  }`}
                >
                  {plan.buttonLabel}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
