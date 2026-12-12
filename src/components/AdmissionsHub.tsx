import { useEffect, useState, FormEvent } from 'react';
import { CheckCircle2, Copy, Printer } from 'lucide-react';
import {
  ADMISSION_ENTRY_POINTS,
  ADMISSION_STEPS,
  SavedApplication,
} from '../data/madrasaData';

interface AdmissionsHubProps {
  selectedEntryId: string;
  onSelectEntry: (entryId: string) => void;
  onSubmitApplication: (app: SavedApplication) => void;
  formSectionRef: React.RefObject<HTMLElement | null>;
}

export function AdmissionsHub({
  selectedEntryId,
  onSelectEntry,
  onSubmitApplication,
  formSectionRef,
}: AdmissionsHubProps) {
  const [entryPointId, setEntryPointId] = useState(selectedEntryId);
  const [studySession, setStudySession] = useState(
    'Weekday Afternoon (Mon–Thu · 2:30 PM – 6:15 PM)'
  );
  const [studentName, setStudentName] = useState('');
  const [gender, setGender] = useState<'Male (Banin)' | 'Female (Banat)'>('Male (Banin)');
  const [ageOrDob, setAgeOrDob] = useState('');
  const [priorLevel, setPriorLevel] = useState("Beginner (Starting Alif-Ba-Ta / Qa'idah)");
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [residentialAddress, setResidentialAddress] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<SavedApplication | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setEntryPointId(selectedEntryId);
    const match = ADMISSION_ENTRY_POINTS.find((item) => item.id === selectedEntryId);
    if (match) {
      setStudySession(match.defaultSession);
    }
  }, [selectedEntryId]);

  function handleEntryCardClick(id: string) {
    onSelectEntry(id);
    setSubmittedRecord(null);
    setErrorMsg('');
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!entryPointId) {
      setErrorMsg('Please select an Admission Entry Point.');
      return;
    }
    if (!studentName.trim() || !ageOrDob.trim()) {
      setErrorMsg('Please enter the student’s full name and age or date of birth.');
      return;
    }
    if (!guardianName.trim() || guardianPhone.trim().length < 7) {
      setErrorMsg('Please provide the parent/guardian’s full name and an active WhatsApp phone number.');
      return;
    }
    if (!residentialAddress.trim()) {
      setErrorMsg('Please enter your residential area/address in Ganmo or environs.');
      return;
    }

    const entryObj =
      ADMISSION_ENTRY_POINTS.find((x) => x.id === entryPointId) ?? ADMISSION_ENTRY_POINTS[0];
    const randomNum = Math.floor(1000 + Math.random() * 8999);
    const record: SavedApplication = {
      refId: `MIG-1448-${randomNum}`,
      studentName: studentName.trim(),
      gender,
      ageOrDob: ageOrDob.trim(),
      guardianName: guardianName.trim(),
      guardianPhone: guardianPhone.trim(),
      residentialAddress: residentialAddress.trim(),
      entryPointId: entryObj.id,
      entryPointTitle: entryObj.title,
      studySession,
      priorLevel,
      submittedAt: new Date().toISOString().slice(0, 10),
      status: 'Received — Pending Saturday Screening',
      screeningDate: 'Upcoming Saturday · 10:00 AM (Ganmo Campus)',
    };

    setErrorMsg('');
    setSubmittedRecord(record);
    onSubmitApplication(record);
  }

  function handleCopyRef() {
    if (!submittedRecord) return;
    navigator.clipboard?.writeText(submittedRecord.refId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      {/* ALL MADRASA ADMISSION ENTRY POINTS SECTION */}
      <section id="entry-points" className="py-16 lg:py-20 bg-white border-b border-[#D9E4F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#D9820B]">
              2026/2027 Session Admissions
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F1E38]">
              All Madrasa Admission Entry Points
            </h2>
            <p className="mt-2.5 text-sm text-[#4A5D7A]">
              Whether enrolling a young learner in Rawdah, entering our I’dadiyyah or Thanawiyyah college, transferring
              from another Madrasa, or applying for an Alumni-sponsored scholarship, select the right entry point below.
            </p>
          </div>

          {/* 3x2 Symmetrical 6 Entry Point Cards Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADMISSION_ENTRY_POINTS.map((entry) => (
              <article
                key={entry.id}
                className={`flex flex-col rounded-2xl overflow-hidden bg-white border transition-shadow hover:shadow-md ${
                  entry.featured ? 'border-[#D9820B]/70' : 'border-[#D9E4F2]'
                }`}
              >
                {/* Colored Card Header Banner */}
                <div
                  className={`px-5 py-3.5 flex items-center justify-between gap-3 text-white ${
                    entry.featured ? 'bg-[#D9820B]' : 'bg-[#123468]'
                  }`}
                >
                  <span className="text-[11px] font-bold tracking-wider uppercase whitespace-nowrap">
                    {entry.badge}
                  </span>
                  <span dir="rtl" lang="ar" className="font-arabic text-base text-white/95 truncate">
                    {entry.arabicTitle}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F1E38] leading-snug">
                      {entry.title}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-medium ${
                        entry.featured ? 'text-[#B46906]' : 'text-[#123468]'
                      }`}
                    >
                      {entry.metaLine}
                    </p>

                    <p className="mt-3 text-xs sm:text-[13px] text-[#4A5D7A] leading-relaxed">
                      {entry.summary}
                    </p>

                    <dl className="mt-4 pt-3.5 border-t border-[#D9E4F2] space-y-1.5 text-xs text-[#4A5D7A]">
                      {entry.details.map((d) => (
                        <div key={d.label}>
                          <dt className="inline font-semibold text-[#0F1E38]">{d.label}: </dt>
                          <dd className="inline">{d.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleEntryCardClick(entry.id)}
                    className={`mt-6 w-full py-2.5 px-4 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      entry.featured
                        ? 'bg-[#D9820B] hover:bg-[#B46906] text-white'
                        : 'bg-[#EBF2FC] hover:bg-[#123468] text-[#123468] hover:text-white'
                    }`}
                  >
                    {entry.buttonLabel}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Deep Royal Blue 4-Step Admission Process Card */}
          <div className="mt-12 islamic-pattern-bg rounded-2xl p-7 sm:p-10 text-white">
            <div className="text-center max-w-xl mx-auto">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Simple 4-Step Admission Process
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#D6E5FA]">
                From online registration to your child’s first day of class in Ganmo
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ADMISSION_STEPS.map((step) => (
                <div key={step.num} className="text-center sm:text-left">
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#D9820B] text-white text-sm font-bold tabular-nums">
                    {step.num}
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-white">{step.title}</h4>
                  <p className="mt-1.5 text-xs text-[#D6E5FA] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INLINE ONLINE STUDENT ADMISSION FORM SECTION */}
      <section
        id="admission-form"
        ref={formSectionRef}
        className="py-16 lg:py-20 bg-[#F4F8FD] border-b border-[#D9E4F2] scroll-mt-20"
      >
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-xl mx-auto">
            <p dir="rtl" lang="ar" className="font-arabic text-xl sm:text-2xl text-[#123468]">
              اسْتِمَارَةُ التَّسْجِيلِ وَالقَبُولِ
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0F1E38]">
              Online Student Admission Form
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#4A5D7A]">
              Fill in the applicant’s details below to generate an instant Admission Reference Number for screening at
              Misbaudeen Islamiy, Ganmo.
            </p>
          </div>

          <div className="mt-8 bg-white rounded-2xl border border-[#D9E4F2] p-6 sm:p-8 lg:p-10 shadow-sm">
            {submittedRecord ? (
              /* Instant Official Printable Reference Slip */
              <div className="space-y-6">
                <div className="p-5 rounded-xl bg-[#EBF2FC] border border-[#123468]/25 flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-[#123468] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#0F1E38]">
                      Alhamdulillah — Application Submitted &amp; Reference Slip Generated
                    </p>
                    <p className="mt-1 text-xs text-[#4A5D7A] leading-relaxed">
                      Present this Reference Number on Saturday at 10:00 AM at Misbaudeen Islamiy, Ganmo for your
                      15-minute placement check. You can also verify your status anytime via the{' '}
                      <strong className="text-[#0F1E38]">Parent / Student Portal</strong>.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl border border-[#D9E4F2] bg-[#F7FAFE]">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D9E4F2]">
                    <div>
                      <p className="text-xs text-[#4A5D7A]">Admission Reference Number</p>
                      <p className="text-2xl sm:text-3xl font-bold text-[#123468] tabular-nums mt-0.5">
                        {submittedRecord.refId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#123468] bg-white border border-[#C9D8EC] hover:bg-[#EBF2FC] rounded-lg cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copied ? 'Copied ID' : 'Copy Reference ID'}</span>
                    </button>
                  </div>

                  <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
                    <div>
                      <dt className="text-[#4A5D7A]">Student Name</dt>
                      <dd className="font-semibold text-[#0F1E38] mt-0.5">
                        {submittedRecord.studentName} ({submittedRecord.gender})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#4A5D7A]">Admission Entry Point</dt>
                      <dd className="font-semibold text-[#0F1E38] mt-0.5">{submittedRecord.entryPointTitle}</dd>
                    </div>
                    <div>
                      <dt className="text-[#4A5D7A]">Preferred Study Session</dt>
                      <dd className="font-semibold text-[#0F1E38] mt-0.5">{submittedRecord.studySession}</dd>
                    </div>
                    <div>
                      <dt className="text-[#4A5D7A]">Parent / Guardian &amp; Phone</dt>
                      <dd className="font-semibold text-[#0F1E38] mt-0.5 tabular-nums">
                        {submittedRecord.guardianName} · {submittedRecord.guardianPhone}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[#4A5D7A]">Screening Schedule</dt>
                      <dd className="font-semibold text-[#123468] mt-0.5">{submittedRecord.screeningDate}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#123468] border border-[#123468] hover:bg-[#123468] hover:text-white rounded-lg transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    <span>Print Admission Slip</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRecord(null);
                      setStudentName('');
                      setAgeOrDob('');
                    }}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#123468] hover:bg-[#0A1D3D] rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Child
                  </button>
                </div>
              </div>
            ) : (
              /* Clean Inline Form Grid */
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="entry-point-select" className="block text-xs font-semibold text-[#0F1E38] mb-1.5">
                      Select Admission Entry Point *
                    </label>
                    <select
                      id="entry-point-select"
                      value={entryPointId}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEntryPointId(val);
                        const found = ADMISSION_ENTRY_POINTS.find((item) => item.id === val);
                        if (found) setStudySession(found.defaultSession);
                      }}
                      className="w-full bg-white border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] rounded-lg"
                    >
                      {ADMISSION_ENTRY_POINTS.map((item, index) => (
                        <option key={item.id} value={item.id}>
                          0{index + 1}. {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="study-session-select" className="block text-xs font-semibold text-[#0F1E38] mb-1.5">
                      Preferred Study Session / Mode *
                    </label>
                    <select
                      id="study-session-select"
                      value={studySession}
                      onChange={(e) => setStudySession(e.target.value)}
                      className="w-full bg-white border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] rounded-lg"
                    >
                      <option value="Weekday Afternoon (Mon–Thu · 2:30 PM – 6:15 PM)">
                        Weekday Afternoon (Mon–Thu · 2:30 PM – 6:15 PM)
                      </option>
                      <option value="Full-Time Day (Mon–Fri · 8:00 AM – 2:30 PM)">
                        Full-Time Day (Mon–Fri · 8:00 AM – 2:30 PM)
                      </option>
                      <option value="Weekend Youth Classes (Sat–Sun · 8:30 AM – 1:15 PM)">
                        Weekend Youth Classes (Sat–Sun · 8:30 AM – 1:15 PM)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="student-fullname" className="block text-xs font-semibold text-[#0F1E38] mb-1.5">
                      Student’s Full Name (Surname First) *
                    </label>
                    <input
                      id="student-fullname"
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="e.g., Abdullahi Maryam Omowumi"
                      className="w-full bg-white border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] placeholder:text-[#4A5D7A]/55 rounded-lg"
                    />
                  </div>

                  <div>
                    <label htmlFor="student-gender" className="block text-xs font-semibold text-[#0F1E38] mb-1.5">
                      Gender *
                    </label>
                    <select
                      id="student-gender"
                      value={gender}
                      onChange={(e) => setGender(e.target.value as 'Male (Banin)' | 'Female (Banat)')}
                      className="w-full bg-white border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] rounded-lg"
                    >
                      <option value="Male (Banin)">Male (Banin)</option>
                      <option value="Female (Banat)">Female (Banat)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="student-age" className="block text-xs font-semibold text-[#0F1E38] mb-1.5">
                      Age / Date of Birth *
                    </label>
                    <input
                      id="student-age"
                      type="text"
                      required
                      value={ageOrDob}
                      onChange={(e) => setAgeOrDob(e.target.value)}
                      placeholder="e.g., 9 years (04/05/2017)"
                      className="w-full bg-white border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] placeholder:text-[#4A5D7A]/55 rounded-lg"
                    />
                  </div>

                  <div>
                    <label htmlFor="prior-quran-level" className="block text-xs font-semibold text-[#0F1E38] mb-1.5">
                      Current Qur’an / Arabic Reading Level
                    </label>
                    <select
                      id="prior-quran-level"
                      value={priorLevel}
                      onChange={(e) => setPriorLevel(e.target.value)}
                      className="w-full bg-white border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] rounded-lg"
                    >
                      <option value="Beginner (Starting Alif-Ba-Ta / Qa'idah)">
                        Beginner (Starting Alif-Ba-Ta / Qa’idah)
                      </option>
                      <option value="Intermediate (Juz' Amma & Basic Tajweed)">
                        Intermediate (Juz’ Amma &amp; Basic Tajweed)
                      </option>
                      <option value="Fluent Mushaf Reader">Fluent Mushaf Reader</option>
                      <option value="Completed Ibtida'iyyah (Entering I'dadiyyah)">
                        Completed Ibtida’iyyah (Entering I’dadiyyah)
                      </option>
                      <option value="Completed I'dadiyyah (Entering Thanawiyyah)">
                        Completed I’dadiyyah (Entering Thanawiyyah)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="guardian-fullname" className="block text-xs font-semibold text-[#0F1E38] mb-1.5">
                      Parent / Guardian Full Name *
                    </label>
                    <input
                      id="guardian-fullname"
                      type="text"
                      required
                      value={guardianName}
                      onChange={(e) => setGuardianName(e.target.value)}
                      placeholder="e.g., Alhaji Yusuf Abdullahi"
                      className="w-full bg-white border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] placeholder:text-[#4A5D7A]/55 rounded-lg"
                    />
                  </div>

                  <div>
                    <label htmlFor="guardian-phone" className="block text-xs font-semibold text-[#0F1E38] mb-1.5">
                      Phone Number (WhatsApp Active) *
                    </label>
                    <input
                      id="guardian-phone"
                      type="tel"
                      required
                      value={guardianPhone}
                      onChange={(e) => setGuardianPhone(e.target.value)}
                      placeholder="e.g., +234 816 620 4021"
                      className="w-full bg-white border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] placeholder:text-[#4A5D7A]/55 rounded-lg"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="residential-address" className="block text-xs font-semibold text-[#0F1E38] mb-1.5">
                      Residential Area / Address in Ganmo or Environs *
                    </label>
                    <input
                      id="residential-address"
                      type="text"
                      required
                      value={residentialAddress}
                      onChange={(e) => setResidentialAddress(e.target.value)}
                      placeholder="e.g., Off Amoyo Road, Ganmo / Ita-Amo / Sawmill Area, Ilorin"
                      className="w-full bg-white border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] placeholder:text-[#4A5D7A]/55 rounded-lg"
                    />
                  </div>
                </div>

                {errorMsg && <p className="text-xs font-semibold text-[#B91C1C]">{errorMsg}</p>}

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#123468] hover:bg-[#0A1D3D] rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Admission Application &amp; Generate Slip
                  </button>
                  <p className="mt-2.5 text-center text-[11px] text-[#4A5D7A]">
                    No online payment required to submit your preliminary application. Screening holds every Saturday at
                    10:00 AM.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
