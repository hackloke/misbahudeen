import { useState, FormEvent } from 'react';
import { CheckCircle2, MapPin, Phone, Plus, Minus, X } from 'lucide-react';
import {
  CAMPUS_FACILITIES,
  FAQ_ITEMS,
  PARENT_TESTIMONIALS,
} from '../data/madrasaData';
import { ResilientImage } from './ResilientImage';

export function CampusAndContactSection() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showMapModal, setShowMapModal] = useState(false);

  // Contact form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('General Admission Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  function handleSend(e: FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || phone.trim().length < 7 || message.trim().length < 5) {
      setErrorMsg('Please enter your full name, a valid phone/WhatsApp number, and your message.');
      return;
    }
    setErrorMsg('');
    setSent(true);
  }

  function getBannerOverlay(accent: 'emerald' | 'teal' | 'amber' | 'forest') {
    switch (accent) {
      case 'amber':
        return 'bg-[#B86A08]/80';
      case 'teal':
        return 'bg-[#1B4B8F]/80';
      case 'forest':
        return 'bg-[#0B2247]/80';
      default:
        return 'bg-[#123468]/80';
    }
  }

  return (
    <>
      {/* SAFE, SERENE & PURPOSE-BUILT CAMPUS + TESTIMONIALS */}
      <section id="campus" className="py-16 lg:py-20 bg-white border-b border-[#D9E4F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F1E38]">
              Safe, Serene &amp; Purpose-Built Campus
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#4A5D7A]">
              Located in a peaceful environment in Ganmo with dedicated facilities for spiritual, academic, and personal
              growth.
            </p>
          </div>

          {/* 4-Column Campus Facilities Cards */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAMPUS_FACILITIES.map((fac) => (
              <article
                key={fac.id}
                className="rounded-2xl overflow-hidden bg-white border border-[#D9E4F2] flex flex-col"
              >
                <div className="relative h-36 overflow-hidden">
                  {fac.image && (
                    <ResilientImage
                      src={fac.image}
                      alt={fac.title}
                      className="h-full"
                      imgClassName="w-full h-full object-cover"
                      fallbackTitle={fac.bannerTitle}
                    />
                  )}
                  <div
                    className={`absolute inset-0 ${getBannerOverlay(
                      fac.accent
                    )} flex items-center justify-center p-4 text-center`}
                  >
                    <span className="text-sm font-bold text-white leading-snug drop-shadow-sm">
                      {fac.bannerTitle}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1">
                  <h3 className="text-sm font-bold text-[#0F1E38]">{fac.title}</h3>
                  <p className="mt-1.5 text-xs text-[#4A5D7A] leading-relaxed">{fac.description}</p>
                </div>
              </article>
            ))}
          </div>

          {/* What Parents & Alumni in Ganmo Say */}
          <div className="mt-12 rounded-2xl bg-[#EBF2FC] border border-[#D3E1F4] p-6 sm:p-9">
            <h3 className="text-center text-lg sm:text-xl font-bold text-[#0F1E38]">
              What Parents &amp; Alumni in Ganmo Say
            </h3>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {PARENT_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.name}
                  className="bg-white rounded-xl border border-[#D3E1F4] p-5 flex flex-col justify-between"
                >
                  <p className="text-xs sm:text-[13px] italic text-[#4A5D7A] leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="mt-4 pt-3 border-t border-[#D9E4F2]">
                    <p className="text-xs font-bold text-[#123468]">{item.name}</p>
                    <p className="text-[11px] text-[#4A5D7A] mt-0.5">{item.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="py-16 lg:py-20 bg-[#F4F8FD] border-b border-[#D9E4F2]">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F1E38]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#4A5D7A]">
              Answers to common questions from parents and prospective students.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl border border-[#D9E4F2] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F7FAFE] transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[#0F1E38]">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#123468] shrink-0" aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#123468] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#4A5D7A] leading-relaxed border-t border-[#D9E4F2]/60">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GET IN TOUCH WITH MISBAUDEEN ISLAMIY, GANMO */}
      <section id="contact" className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Address, Desk & Deep Royal Blue Landmark Guide */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#123468]">
                Visit or Contact Us
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F1E38] leading-tight">
                Get in Touch With Misbaudeen Islamiy, Ganmo
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm text-[#4A5D7A] leading-relaxed">
                Our administrative office is open Monday to Saturday for parent inquiries, campus tours, and physical
                admission form collection.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F7FAFE] border border-[#D9E4F2]">
                  <span className="w-9 h-9 rounded-lg bg-[#123468] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="text-xs text-[#4A5D7A] leading-relaxed">
                    <p className="font-bold text-[#0F1E38] mb-0.5">Campus Address</p>
                    <p>
                      Plot 12, Misbaudeen Close, Off Ilorin–Ajase-Ipo Express Road, Behind Ganmo Central Mosque, Ganmo,
                      Ifelodun LGA, Kwara State, Nigeria.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F7FAFE] border border-[#D9E4F2]">
                  <span className="w-9 h-9 rounded-lg bg-[#123468] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="text-xs text-[#4A5D7A] leading-relaxed">
                    <p className="font-bold text-[#0F1E38] mb-0.5">Contact Person &amp; WhatsApp</p>
                    <p className="tabular-nums font-medium text-[#123468]">+2348166204021, +2348032457777</p>
                    <p>Email: admissions@misbaudeenganmo.edu.ng</p>
                  </div>
                </div>

                {/* Deep Royal Blue Landmark Guide Strip */}
                <div className="rounded-xl bg-[#123468] text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold tracking-wider uppercase text-[#F5B041]">
                      Landmark Guide
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-white mt-0.5">
                      3 mins drive from Ganmo Market Junction along Amoyo Expressway
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowMapModal(true)}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0F1E38] bg-[#D9820B] hover:bg-[#EA931B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Directions →
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Send a Message to Administration Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white border border-[#D9E4F2] p-6 sm:p-8 shadow-sm">
                <h3 className="text-base sm:text-lg font-bold text-[#0F1E38]">
                  Send a Message to the Administration
                </h3>

                {sent ? (
                  <div className="mt-5 p-5 rounded-xl bg-[#EBF2FC] border border-[#123468]/25 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#123468] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-xs text-[#4A5D7A] leading-relaxed">
                      <p className="text-sm font-bold text-[#0F1E38]">Message Received</p>
                      <p className="mt-1">
                        Assalamu Alaikum, {fullName}. Our Ganmo Administrative Office has received your inquiry on{' '}
                        <strong className="text-[#0F1E38]">{topic}</strong> and will respond via {phone}.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setMessage('');
                        }}
                        className="mt-3 font-semibold text-[#123468] underline underline-offset-4 cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSend} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="contact-name" className="sr-only">
                          Your Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your Full Name"
                          className="w-full bg-[#F7FAFE] border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] rounded-lg"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="sr-only">
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Phone / WhatsApp Number"
                          className="w-full bg-[#F7FAFE] border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] rounded-lg"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="sr-only">
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full bg-[#F7FAFE] border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] rounded-lg"
                      >
                        <option value="General Admission Inquiry">General Admission Inquiry</option>
                        <option value="I'dadiyyah & Thanawiyyah Placement">
                          I’dadiyyah &amp; Thanawiyyah Placement
                        </option>
                        <option value="Alumni-Sponsored Scholarship">
                          Alumni-Sponsored Scholarship
                        </option>
                        <option value="Campus Visit & Curriculum Inquiry">
                          Campus Visit &amp; Curriculum Inquiry
                        </option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="sr-only">
                        Message or Question
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your message or question here..."
                        className="w-full bg-[#F7FAFE] border border-[#C9D8EC] focus:border-[#123468] px-3.5 py-2.5 text-sm text-[#0F1E38] rounded-lg"
                      />
                    </div>

                    {errorMsg && <p className="text-xs font-semibold text-[#B91C1C]">{errorMsg}</p>}

                    <button
                      type="submit"
                      className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#123468] hover:bg-[#0A1D3D] rounded-lg transition-colors cursor-pointer"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Directions Modal */}
      {showMapModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="directions-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1D3D]/65 backdrop-blur-[2px]"
          onClick={() => setShowMapModal(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-[#D9E4F2] p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D9E4F2]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#D9820B]">
                  Campus Directions
                </p>
                <h3 id="directions-modal-title" className="text-lg font-bold text-[#0F1E38] mt-0.5">
                  Reaching Misbaudeen Islamiy, Ganmo
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowMapModal(false)}
                aria-label="Close directions"
                className="p-1.5 text-[#4A5D7A] hover:text-[#0F1E38] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#4A5D7A] leading-relaxed">
              <p>
                <strong className="text-[#0F1E38]">From Ilorin (Offa Garage / Sawmill):</strong> Drive south along the
                Ilorin–Ajase-Ipo Express Road toward Ganmo. Immediately past Ganmo Market Junction, turn left by Ganmo
                Central Mosque onto Misbaudeen Close (Plot 12).
              </p>
              <p>
                <strong className="text-[#0F1E38]">From Amoyo / Ajase-Ipo:</strong> Head north past Amoyo Bridge toward
                Ganmo Market Junction; take the right access road behind the Central Mosque.
              </p>
              <div className="p-4 rounded-xl bg-[#F4F8FD] border border-[#D9E4F2] text-xs space-y-1">
                <p className="font-semibold text-[#123468]">Office &amp; Tour Hours</p>
                <p>Monday – Thursday: 8:30 AM – 6:30 PM · Friday: 8:30 AM – 12:30 PM</p>
                <p>Saturday Screening &amp; Tours: 9:00 AM – 2:00 PM</p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowMapModal(false)}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#123468] hover:bg-[#0A1D3D] rounded-lg cursor-pointer"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
