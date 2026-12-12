import { useState, FormEvent } from 'react';
import { CheckCircle2, Search, X } from 'lucide-react';
import { CONTACT_PHONES, MASJID_SALAH_TIMES, SavedApplication } from '../data/madrasaData';

interface ParentPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedApplications: SavedApplication[];
}

export function ParentPortalModal({
  isOpen,
  onClose,
  savedApplications,
}: ParentPortalModalProps) {
  const [activeTab, setActiveTab] = useState<'tracker' | 'salah' | 'alumni'>('tracker');
  const [refInput, setRefInput] = useState('');
  const [foundApp, setFoundApp] = useState<SavedApplication | null>(null);
  const [notFound, setNotFound] = useState(false);

  // Alumni Scholarship sponsorship pledge
  const [pledgeName, setPledgeName] = useState('');
  const [pledgeAmount, setPledgeAmount] = useState('₦5,000 (1 Term Thanawiyyah Student)');
  const [pledgeDone, setPledgeDone] = useState(false);

  if (!isOpen) return null;

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const cleaned = refInput.trim().toUpperCase();
    if (!cleaned) return;
    const match = savedApplications.find((a) => a.refId.toUpperCase() === cleaned);
    if (match) {
      setFoundApp(match);
      setNotFound(false);
    } else {
      setFoundApp(null);
      setNotFound(true);
    }
  }

  function handleQuickSelect(refId: string) {
    setRefInput(refId);
    const match = savedApplications.find((a) => a.refId === refId) ?? null;
    setFoundApp(match);
    setNotFound(!match);
  }

  function handlePledge(e: FormEvent) {
    e.preventDefault();
    if (!pledgeName.trim()) return;
    setPledgeDone(true);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1D3D]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#D9E4F2] p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D9E4F2]">
          <div>
            <p className="text-[11px] font-bold tracking-wider uppercase text-[#D9820B]">
              Misbaudeen Islamiy, Ganmo
            </p>
            <h2 id="portal-modal-title" className="text-xl font-bold text-[#0F1E38] mt-0.5">
              Parent &amp; Student Portal
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close portal"
            className="p-1.5 text-[#4A5D7A] hover:text-[#0F1E38] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Portal Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              { id: 'tracker', label: 'Admission Status' },
              { id: 'salah', label: 'Ganmo Masjid Salah' },
              { id: 'alumni', label: 'Alumni Scholarship Fund' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#123468] text-white border-[#123468]'
                  : 'bg-[#F4F8FD] text-[#4A5D7A] border-[#D9E4F2] hover:text-[#123468]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Application Status Tracker */}
        {activeTab === 'tracker' && (
          <div className="mt-5">
            <p className="text-xs text-[#4A5D7A] leading-relaxed">
              Enter your Admission Reference Number (issued when you submit the online admission form) to verify
              screening dates and class placement.
            </p>

            <form onSubmit={handleSearch} className="mt-4 flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="portal-ref-input" className="sr-only">
                Admission Reference Number
              </label>
              <input
                id="portal-ref-input"
                type="text"
                value={refInput}
                onChange={(e) => setRefInput(e.target.value)}
                placeholder="e.g. MIG-1448-0104"
                className="flex-1 bg-[#F7FAFE] border border-[#C9D8EC] px-3.5 py-2.5 text-sm text-[#0F1E38] rounded-lg tabular-nums"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#123468] hover:bg-[#0A1D3D] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Verify ID</span>
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[#4A5D7A]">
              <span>Recent / sample IDs:</span>
              {savedApplications.slice(0, 3).map((app) => (
                <button
                  key={app.refId}
                  type="button"
                  onClick={() => handleQuickSelect(app.refId)}
                  className="font-semibold text-[#123468] underline underline-offset-2 tabular-nums cursor-pointer"
                >
                  {app.refId}
                </button>
              ))}
            </div>

            {foundApp && (
              <div className="mt-5 p-4 rounded-xl bg-[#EBF2FC] border border-[#123468]/25 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#123468]/15">
                  <span className="font-bold text-[#0F1E38] tabular-nums">{foundApp.refId}</span>
                  <span className="font-bold text-[#123468]">{foundApp.status}</span>
                </div>
                <dl className="mt-3 space-y-1.5 text-[#4A5D7A]">
                  <div className="flex justify-between gap-4">
                    <dt className="font-semibold text-[#0F1E38]">Student</dt>
                    <dd className="text-right">{foundApp.studentName} ({foundApp.gender})</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="font-semibold text-[#0F1E38]">Entry Track</dt>
                    <dd className="text-right">{foundApp.entryPointTitle}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="font-semibold text-[#0F1E38]">Session</dt>
                    <dd className="text-right">{foundApp.studySession}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="font-semibold text-[#0F1E38]">Screening</dt>
                    <dd className="text-right font-semibold text-[#123468]">{foundApp.screeningDate}</dd>
                  </div>
                </dl>
              </div>
            )}

            {notFound && (
              <p className="mt-4 text-xs font-semibold text-[#B91C1C]">
                No application matched “{refInput}”. Please double-check your Reference ID or call {CONTACT_PHONES}.
              </p>
            )}
          </div>
        )}

        {/* Tab 2: Ganmo Masjid Salah Schedule */}
        {activeTab === 'salah' && (
          <div className="mt-5">
            <p className="text-xs text-[#4A5D7A] mb-3">
              Daily Congregational Prayer Schedule at Misbaudeen Central Masjid, Ganmo (WAT / GMT+1).
            </p>
            <div className="rounded-xl overflow-hidden border border-[#D9E4F2]">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#123468] text-white">
                    <th className="py-2.5 px-4">Salah</th>
                    <th className="py-2.5 px-4">Adhan</th>
                    <th className="py-2.5 px-4">Iqamah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9E4F2]">
                  {MASJID_SALAH_TIMES.map((p) => (
                    <tr key={p.name}>
                      <td className="py-2.5 px-4 font-semibold text-[#0F1E38]">{p.name}</td>
                      <td className="py-2.5 px-4 tabular-nums text-[#4A5D7A]">{p.time}</td>
                      <td className="py-2.5 px-4 tabular-nums font-semibold text-[#123468]">{p.iqamah}</td>
                    </tr>
                  ))}
                  <tr className="bg-[#F7FAFE]">
                    <td className="py-2.5 px-4 font-semibold text-[#0F1E38]">Jumu’ah Khutbah</td>
                    <td className="py-2.5 px-4 tabular-nums text-[#4A5D7A]">1:15 PM</td>
                    <td className="py-2.5 px-4 tabular-nums font-semibold text-[#123468]">1:45 PM</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Alumni-Sponsored Scholarship Fund */}
        {activeTab === 'alumni' && (
          <div className="mt-5 space-y-4">
            <p className="text-xs text-[#4A5D7A] leading-relaxed">
              Scholarships at Misbaudeen Islamiy, Ganmo are sponsored by our Alumni Association (Old Students) to
              support deserving Ibtida’iyyah, I’dadiyyah, and Thanawiyyah students.
            </p>
            <div className="p-4 rounded-xl bg-[#F7FAFE] border border-[#D9E4F2] text-xs space-y-1 text-[#4A5D7A]">
              <p className="font-bold text-[#0F1E38]">Alumni Scholarship Coordination Desk</p>
              <p>Contact Person: <span className="tabular-nums font-semibold text-[#123468]">{CONTACT_PHONES}</span></p>
              <p>Sponsorship Units: I’dadiyyah ₦3,500/Term · Thanawiyyah ₦5,000/Term</p>
            </div>

            {pledgeDone ? (
              <div className="p-4 rounded-xl bg-[#EBF2FC] border border-[#123468]/25 flex items-start gap-2.5 text-xs text-[#4A5D7A]">
                <CheckCircle2 className="w-4 h-4 text-[#123468] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#0F1E38]">Jazakumullahu Khayran, {pledgeName}</p>
                  <p className="mt-0.5">
                    Your Alumni Scholarship pledge of {pledgeAmount} has been logged. Our coordinator will reach out via{' '}
                    {CONTACT_PHONES}.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePledge} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={pledgeName}
                    onChange={(e) => setPledgeName(e.target.value)}
                    placeholder="Alumnus / Sponsor Name"
                    className="bg-[#F7FAFE] border border-[#C9D8EC] px-3 py-2 text-xs rounded-lg"
                  />
                  <select
                    value={pledgeAmount}
                    onChange={(e) => setPledgeAmount(e.target.value)}
                    className="bg-[#F7FAFE] border border-[#C9D8EC] px-3 py-2 text-xs rounded-lg"
                  >
                    <option value="₦3,500 (1 Term I'dadiyyah Student)">₦3,500 — Sponsor 1 Term I’dadiyyah</option>
                    <option value="₦5,000 (1 Term Thanawiyyah Student)">₦5,000 — Sponsor 1 Term Thanawiyyah</option>
                    <option value="₦15,000 (Full Year Thanawiyyah)">₦15,000 — Full Year Thanawiyyah</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 text-xs font-semibold text-white bg-[#123468] hover:bg-[#0A1D3D] rounded-lg cursor-pointer"
                >
                  Pledge Alumni Scholarship Support
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
