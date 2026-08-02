import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu, X, Phone, MessageCircle, MapPin, Clock, CheckCircle2, Star, Quote,
  Award, GraduationCap, ShieldCheck, Sparkles, Baby, Zap, Smile, ChevronDown,
  ChevronLeft, ChevronRight, Instagram, Facebook, Youtube, Send, Users,
  CreditCard, Stethoscope, Activity, Feather, Camera, Sun, Calendar,
} from 'lucide-react';

/* ---------------------------------------------------------------------- */
/*  BRAND TOKENS                                                          */
/* ---------------------------------------------------------------------- */

const COLORS = {
  ink: '#0F3D3E',
  inkSoft: '#175655',
  base: '#F7F8F6',
  baseAlt: '#EEF2EE',
  mint: '#CFE8E0',
  mintSoft: '#E7F3EF',
  coral: '#D64550',
  coralDark: '#B93743',
  coralSoft: '#FBE6E4',
  charcoal: '#1B2422',
  muted: '#5C6B67',
  gold: '#D4A857',
  white: '#FFFFFF',
};

const CLINIC_PHONE_DISPLAY = '+91 98765 43210';
const CLINIC_WHATSAPP = '919876543210';
const CLINIC_ADDRESS = '2nd Floor, Shree Complex, Pur Road, Near Fountain Circle, Bhilwara, Rajasthan – 311001';

const FONT_DISPLAY = "'Fraunces', serif";
const FONT_BODY = "'Manrope', sans-serif";
const FONT_MONO = "'IBM Plex Mono', monospace";

/* ---------------------------------------------------------------------- */
/*  STATIC CONTENT                                                        */
/* ---------------------------------------------------------------------- */

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Meet the Doctor', href: '#doctor' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

const STATS = [
  { icon: Clock, value: '11+', label: 'Years of Experience' },
  { icon: Users, value: '9,400+', label: 'Smiles Treated' },
  { icon: Star, value: '4.9 / 5', label: 'Google Rating (312 reviews)' },
  { icon: CheckCircle2, value: '18,000+', label: 'Procedures Completed' },
];

const MISSION_PILLARS = [
  { icon: Feather, title: 'Pain-Free Care', desc: 'Modern anaesthesia and laser dentistry keep every visit comfortable, start to finish.' },
  { icon: CheckCircle2, title: 'Transparent Pricing', desc: 'Every treatment is quoted upfront on this page. No surprise line items at checkout.' },
  { icon: Users, title: 'Family-First Dentistry', desc: 'From age 4 to 84 — one clinic your whole family can rely on for the long term.' },
  { icon: ShieldCheck, title: 'Sterile & Safe', desc: 'Autoclave sterilisation and single-use disposables, without exception, for every patient.' },
];

const EDUCATION = [
  { year: '2011', text: 'BDS — Rajasthan University of Health Sciences' },
  { year: '2015', text: 'MDS, Prosthodontics & Crown Bridge — Manipal College of Dental Sciences' },
  { year: '2016', text: 'Certified in Digital Smile Design — Mumbai' },
  { year: '2019', text: 'Advanced Implantology Fellowship — Delhi' },
  { year: '2020', text: 'Founded Smilecraft Dental Studio, Bhilwara' },
];

const ACHIEVEMENTS = [
  'Best Emerging Dental Practice — Bhilwara Healthcare Awards, 2023',
  '9,400+ smiles treated across Bhilwara & nearby districts since 2020',
  'Guest speaker, Rajasthan Dental Conclave 2024',
  'Active member, Indian Dental Association — Bhilwara Chapter',
];

const SERVICES = [
  { icon: Stethoscope, name: 'General Checkup & Cleaning', desc: 'Routine exams, scaling and polishing to catch problems before they start.', price: '₹500' },
  { icon: Activity, name: 'Root Canal Treatment', desc: 'Single-sitting RCT with rotary technology — save the tooth, skip the pain.', price: '₹3,500' },
  { icon: Sparkles, name: 'Cosmetic Dentistry & Veneers', desc: 'Reshape, brighten and perfect your smile with porcelain veneers.', price: '₹6,000' },
  { icon: Smile, name: 'Braces & Clear Aligners', desc: 'Metal, ceramic or invisible aligners for every age and budget.', price: '₹25,000' },
  { icon: ShieldCheck, name: 'Dental Implants', desc: 'Permanent, natural-looking replacement for missing teeth.', price: '₹18,000' },
  { icon: Baby, name: 'Pediatric Dentistry', desc: 'Gentle, friendly dental care designed to keep kids smiling.', price: '₹800' },
  { icon: Sun, name: 'Teeth Whitening', desc: 'Safe, in-clinic whitening for a visibly brighter smile in one visit.', price: '₹4,000' },
  { icon: Zap, name: 'Emergency Dental Care', desc: 'Sudden toothache or a broken tooth? Same-day slots, every single day.', price: '₹1,000' },
];

const WHY_US = [
  { icon: Camera, title: 'Digital X-Ray & 3D Imaging', desc: 'Instant, low-radiation diagnostics for accurate treatment planning.' },
  { icon: Feather, title: 'Laser & Painless Dentistry', desc: 'Minimal discomfort, faster healing, no unnecessary drilling.' },
  { icon: CreditCard, title: 'EMI & Easy Payment Plans', desc: 'Split treatments above ₹15,000 into interest-free monthly plans.' },
  { icon: Clock, title: 'Same-Day Emergency Slots', desc: "Toothaches don't wait for Monday — neither do we." },
  { icon: ShieldCheck, title: 'Hospital-Grade Sterilization', desc: 'Autoclaved instruments and single-use disposables, every patient.' },
  { icon: Users, title: 'Hindi, English & Mewari Spoken', desc: 'Comfortable, clear communication for every patient who walks in.' },
];

const GALLERY = [
  { icon: Users, title: 'Reception & Waiting Lounge' },
  { icon: Stethoscope, title: 'Treatment Room' },
  { icon: Camera, title: 'Digital X-Ray Suite' },
  { icon: ShieldCheck, title: 'Sterilization Unit' },
  { icon: Baby, title: "Kids' Corner" },
  { icon: MessageCircle, title: 'Consultation Room' },
];

const TESTIMONIALS = [
  { name: 'Kavita Sharma', service: 'Root Canal Treatment', text: 'Root canal ka naam sunke dar gayi thi, par Dr. Rathore ne itni sahajta se kiya ki pata hi nahi chala kab ho gaya. Bahut caring staff hai.' },
  { name: 'Mohit Jain', service: 'Braces & Aligners', text: 'Braces yahin se lagwaye — pricing shuru se hi clear thi, koi hidden cost nahi nikla. Staff bhi bahut friendly hai.' },
  { name: 'Anjali Rathi', service: 'Pediatric Dentistry', text: 'Meri beti ka pehla dental visit tha. Itna comfortable rakha usse ki ab wo khud jaana chahti hai clinic!' },
  { name: 'Deepak Soni', service: 'Dental Implants', text: 'Implant karvaya yahan — bilkul professional setup hai, Bhilwara mein aisi facility pehle nahi dekhi thi.' },
];

const FAQS = [
  { q: 'Does root canal treatment hurt?', a: 'With modern anaesthesia, most patients feel no more discomfort than a routine filling. Sedation is also available for anxious patients.' },
  { q: 'Do you offer EMI or installment payments?', a: 'Yes — treatments above ₹15,000 are eligible for no-cost EMI through our partner providers.' },
  { q: 'Can I get an emergency appointment on Sunday?', a: "Yes, Sundays are reserved for emergencies only. Message us on WhatsApp and we'll confirm a slot within the hour." },
  { q: 'Do you treat children?', a: 'Absolutely — we run a dedicated pediatric setup with a team trained to make first visits stress-free.' },
  { q: 'Do you accept health insurance?', a: 'Most major insurance providers are accepted. Bring your policy details and our front desk will verify coverage before treatment.' },
];

const TIME_SLOTS = ['10:00 AM', '10:45 AM', '11:30 AM', '12:15 PM', '5:00 PM', '5:45 PM', '6:30 PM', '7:15 PM'];
const isSlotTaken = (dayIdx, slotIdx) => (dayIdx * 3 + slotIdx * 2) % 5 === 0;

const CLINIC_HOURS = [
  { day: 'Monday – Saturday', time: '10:00 AM – 2:00 PM, 5:00 PM – 8:00 PM' },
  { day: 'Sunday', time: 'Emergency appointments only' },
];

/* ---------------------------------------------------------------------- */
/*  SMALL SHARED COMPONENTS                                                */
/* ---------------------------------------------------------------------- */

const SmileMark = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="12" fill={COLORS.ink} />
    <path d="M11 16c0 7 4.5 11 9 11s9-4 9-11" stroke={COLORS.coral} strokeWidth="2.6" strokeLinecap="round" fill="none" />
    <circle cx="14.5" cy="14" r="1.7" fill={COLORS.mint} />
    <circle cx="25.5" cy="14" r="1.7" fill={COLORS.mint} />
  </svg>
);

const ArcDivider = ({ flip = false, fill = COLORS.base }) => (
  <div className="w-full overflow-hidden leading-none" aria-hidden="true" style={{ transform: flip ? 'rotate(180deg)' : 'none', backgroundColor: 'transparent' }}>
    <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="w-full h-8 sm:h-12 block">
      <path d="M0,0 C300,58 900,58 1200,0 L1200,60 L0,60 Z" fill={fill} />
    </svg>
  </div>
);

const Eyebrow = ({ children, dark = false }) => (
  <p
    className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-3"
    style={{ color: dark ? COLORS.mint : COLORS.coral, fontFamily: FONT_MONO }}
  >
    {children}
  </p>
);

const SectionHeading = ({ eyebrow, title, subtitle, dark = false, center = false }) => (
  <div className={`max-w-2xl mb-12 sm:mb-16 ${center ? 'mx-auto text-center' : ''}`}>
    <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
    <h2
      className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] mb-4"
      style={{ color: dark ? COLORS.white : COLORS.ink, fontFamily: FONT_DISPLAY }}
    >
      {title}
    </h2>
    {subtitle && (
      <p className="text-base sm:text-lg leading-relaxed" style={{ color: dark ? COLORS.mint : COLORS.muted }}>
        {subtitle}
      </p>
    )}
  </div>
);

const PrimaryButton = ({ children, onClick, href, icon: Icon, className = '' }) => {
  const cls = `inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5 shadow-lg ${className}`;
  const style = { backgroundColor: COLORS.coral, color: COLORS.white, boxShadow: '0 10px 25px -8px rgba(214,69,80,0.55)' };
  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={cls} style={style}>
        {Icon && <Icon size={18} />}
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={cls} style={style}>
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
};

const SecondaryButton = ({ children, href, icon: Icon, dark = false, className = '' }) => (
  <a
    href={href}
    target={href && href.startsWith('http') ? '_blank' : undefined}
    rel="noreferrer"
    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base border-2 transition-all duration-300 hover:-translate-y-0.5 ${className}`}
    style={{ borderColor: dark ? COLORS.mint : COLORS.ink, color: dark ? COLORS.white : COLORS.ink }}
  >
    {Icon && <Icon size={18} />}
    {children}
  </a>
);

/* ---------------------------------------------------------------------- */
/*  MAIN COMPONENT                                                        */
/* ---------------------------------------------------------------------- */

export default function SmilecraftDentalDemo() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  // Booking state
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(t);
  }, []);

  const days = useMemo(() => {
    const arr = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      arr.push({
        weekday: d.toLocaleDateString('en-IN', { weekday: 'short' }),
        date: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
        full: d.toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }),
      });
    }
    return arr;
  }, []);

  const handleDaySelect = (idx) => {
    setSelectedDay(idx);
    setSelectedSlot(null);
  };

  const handleBooking = (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      setFormError('Please select a time slot for your visit.');
      return;
    }
    if (!patientName.trim() || patientPhone.trim().replace(/\D/g, '').length < 10) {
      setFormError('Please enter your name and a valid 10-digit phone number.');
      return;
    }
    setFormError('');
    setConfirmed(true);
  };

  const resetBooking = () => {
    setConfirmed(false);
    setSelectedSlot(null);
    setPatientName('');
    setPatientPhone('');
    setNotes('');
    setFormError('');
  };

  const whatsappBookingText = encodeURIComponent(
    `Hi Smilecraft Dental Studio! I'd like to confirm my appointment:\nService: ${selectedService}\nDate: ${days[selectedDay]?.full}\nTime: ${selectedSlot}\nName: ${patientName}\nPhone: ${patientPhone}${notes ? `\nNotes: ${notes}` : ''}`
  );
  const whatsappBookingLink = `https://wa.me/${CLINIC_WHATSAPP}?text=${whatsappBookingText}`;
  const whatsappGeneralLink = `https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent('Hi Smilecraft Dental Studio, I would like to know more about your treatments.')}`;
  const callLink = `tel:${CLINIC_PHONE_DISPLAY.replace(/\s/g, '')}`;
  const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(CLINIC_ADDRESS)}&output=embed`;
  const mapsDirectionsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CLINIC_ADDRESS)}`;

  const closeMenuAnd = (fn) => (e) => {
    setMenuOpen(false);
    if (fn) fn(e);
  };

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: COLORS.base, color: COLORS.charcoal, fontFamily: FONT_BODY }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Manrope:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap');
        html { scroll-behavior: smooth; }
        @keyframes floatY { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(214,69,80,0.45); } 70% { box-shadow: 0 0 0 16px rgba(214,69,80,0); } 100% { box-shadow: 0 0 0 0 rgba(214,69,80,0); } }
        .float-a { animation: floatY 4.2s ease-in-out infinite; }
        .float-b { animation: floatY 4.8s ease-in-out infinite; animation-delay: .5s; }
        .wa-pulse { animation: pulseRing 2.6s infinite; }
        @media (prefers-reduced-motion: reduce) {
          .float-a, .float-b, .wa-pulse { animation: none; }
          html { scroll-behavior: auto; }
        }
      `}</style>

      {/* ================= HEADER ================= */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(247,248,246,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          boxShadow: scrolled ? '0 1px 0 rgba(15,61,62,0.08)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[76px] flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 shrink-0">
            <SmileMark size={38} />
            <div className="leading-tight">
              <p className="font-semibold text-[15px] sm:text-base" style={{ fontFamily: FONT_DISPLAY, color: COLORS.ink }}>Smilecraft Dental Studio</p>
              <p className="text-[11px] tracking-wide uppercase" style={{ color: COLORS.muted, fontFamily: FONT_MONO }}>Bhilwara, Rajasthan</p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium transition-colors hover:opacity-70" style={{ color: COLORS.charcoal }}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a href={callLink} className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-full border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: COLORS.ink, color: COLORS.ink }}>
              <Phone size={16} /> Call
            </a>
            <a href="#booking" className="flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5 shadow-md" style={{ backgroundColor: COLORS.coral, color: COLORS.white }}>
              <Calendar size={16} /> Book Appointment
            </a>
          </div>

          <button className="lg:hidden p-2" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu">
            {menuOpen ? <X size={26} color={COLORS.ink} /> : <Menu size={26} color={COLORS.ink} />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden px-5 pb-6 flex flex-col gap-1" style={{ backgroundColor: COLORS.base, borderTop: `1px solid ${COLORS.baseAlt}` }}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={closeMenuAnd()} className="py-3 text-base font-medium border-b" style={{ color: COLORS.charcoal, borderColor: COLORS.baseAlt }}>
                {l.label}
              </a>
            ))}
            <div className="flex gap-3 mt-4">
              <a href={callLink} className="flex-1 text-center py-3 rounded-full font-semibold text-sm border-2" style={{ borderColor: COLORS.ink, color: COLORS.ink }}>Call Now</a>
              <a href="#booking" onClick={closeMenuAnd()} className="flex-1 text-center py-3 rounded-full font-semibold text-sm" style={{ backgroundColor: COLORS.coral, color: COLORS.white }}>Book Appointment</a>
            </div>
          </div>
        )}
      </header>

      <main className="pt-[76px]">
        {/* ================= HERO ================= */}
        <section id="home" className="relative overflow-hidden px-5 sm:px-8 lg:px-10 pt-14 pb-10 sm:pt-20 sm:pb-16">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
            <div
              className={`transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              <Eyebrow>Smilecraft Dental Studio · Bhilwara</Eyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] mb-6" style={{ fontFamily: FONT_DISPLAY, color: COLORS.ink }}>
                Dentistry that feels less like a clinic, more like care.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed mb-8 max-w-lg" style={{ color: COLORS.muted }}>
                Dr. Priya Rathore and team bring painless, transparent, family-first dental care to Pur Road, Bhilwara — with same-day appointments and upfront pricing on every treatment.
              </p>
              <div className="flex flex-wrap gap-4 mb-9">
                <PrimaryButton href="#booking" icon={Calendar}>Book an Appointment</PrimaryButton>
                <SecondaryButton href={whatsappGeneralLink} icon={MessageCircle}>Chat on WhatsApp</SecondaryButton>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium" style={{ color: COLORS.ink }}>
                <span className="flex items-center gap-1.5"><Clock size={16} style={{ color: COLORS.coral }} /> 11+ Years Experience</span>
                <span className="flex items-center gap-1.5"><Users size={16} style={{ color: COLORS.coral }} /> 9,400+ Smiles Treated</span>
                <span className="flex items-center gap-1.5"><Star size={16} style={{ color: COLORS.coral }} /> 4.9★ Google Rating</span>
              </div>
            </div>

            <div className={`relative h-[420px] sm:h-[480px] transition-all duration-700 delay-150 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] rounded-full" style={{ backgroundColor: COLORS.mint, opacity: 0.55 }} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] rounded-full flex items-center justify-center shadow-2xl" style={{ backgroundColor: COLORS.white, border: `2px dashed ${COLORS.ink}55` }}>
                  <SmileMark size={100} />
                </div>
              </div>

              <div className="float-a absolute top-4 left-0 sm:left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 max-w-[200px]" style={{ transform: 'rotate(-4deg)' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: COLORS.coralSoft }}>
                  <Users size={18} style={{ color: COLORS.coral }} />
                </div>
                <div>
                  <p className="text-sm font-bold leading-none" style={{ color: COLORS.ink }}>9,400+</p>
                  <p className="text-[11px]" style={{ color: COLORS.muted }}>Smiles treated</p>
                </div>
              </div>

              <div className="float-b absolute bottom-8 right-0 sm:right-2 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 max-w-[210px]" style={{ transform: 'rotate(3deg)' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: COLORS.mintSoft }}>
                  <Star size={18} style={{ color: COLORS.ink }} />
                </div>
                <div>
                  <p className="text-sm font-bold leading-none" style={{ color: COLORS.ink }}>4.9 / 5</p>
                  <p className="text-[11px]" style={{ color: COLORS.muted }}>312 Google reviews</p>
                </div>
              </div>

              <div className="float-a absolute top-24 right-0 sm:right-6 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 max-w-[190px]" style={{ transform: 'rotate(-2deg)', animationDelay: '1s' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: COLORS.coralSoft }}>
                  <Zap size={18} style={{ color: COLORS.coral }} />
                </div>
                <div>
                  <p className="text-sm font-bold leading-none" style={{ color: COLORS.ink }}>Same-day</p>
                  <p className="text-[11px]" style={{ color: COLORS.muted }}>Emergency slots</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ArcDivider fill={COLORS.ink} />

        {/* ================= STATS BAND ================= */}
        <section className="py-14 sm:py-16" style={{ backgroundColor: COLORS.ink }}>
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                  <s.icon size={22} style={{ color: COLORS.mint }} />
                </div>
                <p className="text-2xl sm:text-3xl font-semibold mb-1" style={{ fontFamily: FONT_DISPLAY, color: COLORS.white }}>{s.value}</p>
                <p className="text-xs sm:text-sm" style={{ color: COLORS.mint }}>{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <ArcDivider flip fill={COLORS.base} />

        {/* ================= ABOUT / MISSION ================= */}
        <section id="about" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10">
          <div className="max-w-7xl mx-auto">
            <SectionHeading
              eyebrow="Our Philosophy"
              title="Four promises behind every appointment."
              subtitle="We built Smilecraft around the things Bhilwara patients told us mattered most — comfort, honesty, and a clinic the whole family can trust."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {MISSION_PILLARS.map((p) => (
                <div key={p.title} className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1" style={{ backgroundColor: COLORS.mintSoft }}>
                  <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: COLORS.white }}>
                    <p.icon size={20} style={{ color: COLORS.ink }} />
                  </div>
                  <h3 className="font-semibold text-base mb-2" style={{ color: COLORS.ink, fontFamily: FONT_DISPLAY }}>{p.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: COLORS.muted }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= MEET THE DOCTOR ================= */}
        <section id="doctor" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10" style={{ backgroundColor: COLORS.mintSoft }}>
          <div className="max-w-7xl mx-auto">
            <SectionHeading eyebrow="Meet the Doctor" title="The hands — and philosophy — behind your smile." />
            <div className="grid lg:grid-cols-[340px_1fr] gap-12 items-start">
              {/* Portrait / monogram seal */}
              <div className="flex flex-col items-center lg:items-start">
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 mb-6">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed" style={{ borderColor: `${COLORS.ink}40` }} />
                  <div className="absolute inset-3 rounded-full flex items-center justify-center shadow-xl" style={{ backgroundColor: COLORS.ink }}>
                    <span className="text-6xl font-semibold" style={{ fontFamily: FONT_DISPLAY, color: COLORS.white, fontStyle: 'italic' }}>PR</span>
                  </div>
                </div>
                <h3 className="text-2xl font-semibold mb-1" style={{ fontFamily: FONT_DISPLAY, color: COLORS.ink }}>Dr. Priya Rathore</h3>
                <p className="text-sm font-medium mb-4" style={{ color: COLORS.coral }}>BDS, MDS (Prosthodontics &amp; Crown Bridge)</p>
                <p className="text-xs" style={{ color: COLORS.muted }}>Rajasthan Dental Council Reg. No. RDC-14827</p>
              </div>

              <div>
                <div className="rounded-2xl p-6 sm:p-8 mb-8 relative" style={{ backgroundColor: COLORS.white }}>
                  <Quote size={30} style={{ color: COLORS.mint }} className="mb-3" />
                  <p className="text-lg sm:text-xl leading-relaxed italic mb-4" style={{ fontFamily: FONT_DISPLAY, color: COLORS.ink }}>
                    "I don't just treat teeth — I rebuild confidence, one smile at a time. Every patient who walks in nervous should walk out smiling."
                  </p>
                  <p className="text-sm font-semibold" style={{ color: COLORS.muted }}>— Dr. Priya Rathore</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <h4 className="flex items-center gap-2 font-semibold text-base mb-4" style={{ color: COLORS.ink }}>
                      <GraduationCap size={19} style={{ color: COLORS.coral }} /> Education &amp; Training
                    </h4>
                    <ul className="space-y-4">
                      {EDUCATION.map((e, i) => (
                        <li key={e.year} className="flex gap-3">
                          <span
                            className="shrink-0 w-9 h-7 rounded-full flex items-center justify-center text-[11px] font-bold"
                            style={{ backgroundColor: COLORS.ink, color: COLORS.white, fontFamily: FONT_MONO }}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <div>
                            <p className="text-xs font-semibold mb-0.5" style={{ color: COLORS.coral, fontFamily: FONT_MONO }}>{e.year}</p>
                            <p className="text-sm leading-snug" style={{ color: COLORS.charcoal }}>{e.text}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 font-semibold text-base mb-4" style={{ color: COLORS.ink }}>
                      <Award size={19} style={{ color: COLORS.coral }} /> Achievements
                    </h4>
                    <ul className="space-y-3">
                      {ACHIEVEMENTS.map((a) => (
                        <li key={a} className="flex gap-2.5 text-sm leading-snug" style={{ color: COLORS.charcoal }}>
                          <CheckCircle2 size={17} className="shrink-0 mt-0.5" style={{ color: COLORS.ink }} />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SERVICES ================= */}
        <section id="services" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10">
          <div className="max-w-7xl mx-auto">
            <SectionHeading
              eyebrow="Services &amp; Pricing"
              title="Every treatment, priced upfront."
              subtitle="No hidden charges, no surprise estimates — just the starting price for every common procedure, right here."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SERVICES.map((s) => (
                <div
                  key={s.name}
                  className="rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col"
                  style={{ borderColor: COLORS.baseAlt, backgroundColor: COLORS.white }}
                >
                  <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: COLORS.coralSoft }}>
                    <s.icon size={20} style={{ color: COLORS.coral }} />
                  </div>
                  <h3 className="font-semibold text-base mb-2 leading-snug" style={{ color: COLORS.ink, fontFamily: FONT_DISPLAY }}>{s.name}</h3>
                  <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: COLORS.muted }}>{s.desc}</p>
                  <p className="text-sm font-bold" style={{ color: COLORS.ink, fontFamily: FONT_MONO }}>from {s.price}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ArcDivider fill={COLORS.ink} />

        {/* ================= WHY CHOOSE US ================= */}
        <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10" style={{ backgroundColor: COLORS.ink }}>
          <div className="max-w-7xl mx-auto">
            <SectionHeading eyebrow="Why Patients Choose Us" title="Small clinic feel, hospital-grade standards." dark />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_US.map((w) => (
                <div key={w.title} className="flex gap-4">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                    <w.icon size={19} style={{ color: COLORS.mint }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-base mb-1.5" style={{ color: COLORS.white }}>{w.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: COLORS.mint }}>{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ArcDivider flip fill={COLORS.base} />

        {/* ================= GALLERY ================= */}
        <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10">
          <div className="max-w-7xl mx-auto">
            <SectionHeading eyebrow="Inside The Studio" title="A clinic designed to put you at ease." subtitle="Real photos of these spaces go here — this layout shows exactly where each one will sit." />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {GALLERY.map((g) => (
                <div
                  key={g.title}
                  className="aspect-[4/3] rounded-2xl flex flex-col items-center justify-center gap-3 border-2 border-dashed transition-all duration-300 hover:-translate-y-1"
                  style={{ borderColor: `${COLORS.ink}30`, backgroundColor: COLORS.mintSoft }}
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: COLORS.white }}>
                    <g.icon size={24} style={{ color: COLORS.ink }} />
                  </div>
                  <p className="text-sm font-semibold" style={{ color: COLORS.ink }}>{g.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}
        <section id="reviews" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10" style={{ backgroundColor: COLORS.coralSoft }}>
          <div className="max-w-7xl mx-auto">
            <SectionHeading eyebrow="Patient Reviews" title="Real words from Bhilwara families." center />
            <div className="max-w-2xl mx-auto">
              <div className="rounded-3xl p-8 sm:p-10 shadow-xl relative" style={{ backgroundColor: COLORS.white }}>
                <Quote size={32} style={{ color: COLORS.coral, opacity: 0.35 }} className="mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={COLORS.gold} style={{ color: COLORS.gold }} />)}
                </div>
                <p className="text-lg leading-relaxed mb-6 min-h-[96px]" style={{ color: COLORS.charcoal, fontFamily: FONT_DISPLAY }}>
                  "{TESTIMONIALS[testimonialIndex].text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm" style={{ color: COLORS.ink }}>{TESTIMONIALS[testimonialIndex].name}</p>
                    <p className="text-xs" style={{ color: COLORS.muted }}>{TESTIMONIALS[testimonialIndex].service}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setTestimonialIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                      className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                      style={{ backgroundColor: COLORS.mintSoft }}
                      aria-label="Previous review"
                    >
                      <ChevronLeft size={18} style={{ color: COLORS.ink }} />
                    </button>
                    <button
                      onClick={() => setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length)}
                      className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                      style={{ backgroundColor: COLORS.mintSoft }}
                      aria-label="Next review"
                    >
                      <ChevronRight size={18} style={{ color: COLORS.ink }} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex justify-center gap-2 mt-6">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    onClick={() => setTestimonialIndex(i)}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{ width: i === testimonialIndex ? 24 : 8, backgroundColor: i === testimonialIndex ? COLORS.coral : `${COLORS.ink}30` }}
                    aria-label={`Show review ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mx-auto">
            <SectionHeading eyebrow="Common Questions" title="Everything patients usually ask us." center />
            <div className="space-y-3">
              {FAQS.map((f, i) => (
                <div key={f.q} className="rounded-2xl border overflow-hidden" style={{ borderColor: COLORS.baseAlt }}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
                  >
                    <span className="font-semibold text-sm sm:text-base" style={{ color: COLORS.ink }}>{f.q}</span>
                    <ChevronDown
                      size={20}
                      className="shrink-0 transition-transform duration-300"
                      style={{ color: COLORS.coral, transform: openFaq === i ? 'rotate(180deg)' : 'none' }}
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                      <p className="text-sm leading-relaxed" style={{ color: COLORS.muted }}>{f.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= BOOKING ================= */}
        <section id="booking" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10" style={{ backgroundColor: COLORS.mintSoft }}>
          <div className="max-w-4xl mx-auto">
            <SectionHeading eyebrow="Book Your Visit" title="Pick a slot — it takes less than a minute." center />

            {!confirmed ? (
              <form onSubmit={handleBooking} className="rounded-3xl p-6 sm:p-10 shadow-xl" style={{ backgroundColor: COLORS.white }}>
                <label className="block text-sm font-semibold mb-3" style={{ color: COLORS.ink }}>1. Choose a service</label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-xl px-4 py-3 mb-7 text-sm border-2 outline-none"
                  style={{ borderColor: COLORS.baseAlt, color: COLORS.charcoal, backgroundColor: COLORS.base }}
                >
                  {SERVICES.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>

                <label className="block text-sm font-semibold mb-3" style={{ color: COLORS.ink }}>2. Choose a day</label>
                <div className="flex gap-2 sm:gap-3 mb-7 overflow-x-auto pb-1">
                  {days.map((d, i) => (
                    <button
                      type="button"
                      key={d.full}
                      onClick={() => handleDaySelect(i)}
                      className="shrink-0 w-16 sm:w-20 py-3 rounded-xl text-center transition-all duration-200 border-2"
                      style={{
                        borderColor: selectedDay === i ? COLORS.coral : COLORS.baseAlt,
                        backgroundColor: selectedDay === i ? COLORS.coralSoft : COLORS.base,
                      }}
                    >
                      <p className="text-[11px] font-semibold uppercase" style={{ color: COLORS.muted }}>{d.weekday}</p>
                      <p className="text-sm font-bold" style={{ color: COLORS.ink }}>{d.date}</p>
                    </button>
                  ))}
                </div>

                <label className="block text-sm font-semibold mb-3" style={{ color: COLORS.ink }}>3. Choose a time</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-7">
                  {TIME_SLOTS.map((slot, i) => {
                    const taken = isSlotTaken(selectedDay, i);
                    const active = selectedSlot === slot;
                    return (
                      <button
                        type="button"
                        key={slot}
                        disabled={taken}
                        onClick={() => setSelectedSlot(slot)}
                        className="py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-200"
                        style={{
                          borderColor: active ? COLORS.ink : COLORS.baseAlt,
                          backgroundColor: taken ? COLORS.baseAlt : active ? COLORS.ink : COLORS.base,
                          color: taken ? COLORS.muted : active ? COLORS.white : COLORS.charcoal,
                          opacity: taken ? 0.55 : 1,
                          cursor: taken ? 'not-allowed' : 'pointer',
                          textDecoration: taken ? 'line-through' : 'none',
                        }}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>

                <label className="block text-sm font-semibold mb-3" style={{ color: COLORS.ink }}>4. Your details</label>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Full name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="rounded-xl px-4 py-3 text-sm border-2 outline-none"
                    style={{ borderColor: COLORS.baseAlt, backgroundColor: COLORS.base }}
                  />
                  <input
                    type="tel"
                    placeholder="Phone / WhatsApp number"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="rounded-xl px-4 py-3 text-sm border-2 outline-none"
                    style={{ borderColor: COLORS.baseAlt, backgroundColor: COLORS.base }}
                  />
                </div>
                <textarea
                  placeholder="Anything we should know? (optional)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full rounded-xl px-4 py-3 text-sm border-2 outline-none mb-2 resize-none"
                  style={{ borderColor: COLORS.baseAlt, backgroundColor: COLORS.base }}
                />

                {formError && <p className="text-sm font-medium mb-4" style={{ color: COLORS.coralDark }}>{formError}</p>}

                <button
                  type="submit"
                  className="w-full mt-4 flex items-center justify-center gap-2 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
                  style={{ backgroundColor: COLORS.coral, color: COLORS.white }}
                >
                  <Send size={18} /> Confirm Appointment Request
                </button>
                <p className="text-xs text-center mt-3" style={{ color: COLORS.muted }}>We'll confirm your slot by call or WhatsApp within a few hours.</p>
              </form>
            ) : (
              <div className="rounded-3xl p-8 sm:p-12 shadow-xl text-center" style={{ backgroundColor: COLORS.white }}>
                <div className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center" style={{ backgroundColor: COLORS.mintSoft }}>
                  <CheckCircle2 size={32} style={{ color: COLORS.ink }} />
                </div>
                <h3 className="text-2xl font-semibold mb-3" style={{ fontFamily: FONT_DISPLAY, color: COLORS.ink }}>Request received, {patientName.split(' ')[0]}!</h3>
                <p className="text-sm leading-relaxed mb-7 max-w-sm mx-auto" style={{ color: COLORS.muted }}>
                  {selectedService} · {days[selectedDay]?.full} · {selectedSlot}. Tap below to send it on WhatsApp and get an instant confirmation.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <PrimaryButton href={whatsappBookingLink} icon={MessageCircle}>Confirm on WhatsApp</PrimaryButton>
                  <button onClick={resetBooking} className="inline-flex items-center justify-center px-6 py-3.5 rounded-full font-semibold text-sm border-2" style={{ borderColor: COLORS.baseAlt, color: COLORS.ink }}>
                    Book Another Slot
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ================= LOCATION ================= */}
        <section id="location" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10">
          <div className="max-w-7xl mx-auto">
            <SectionHeading eyebrow="Find Us" title="Right on Pur Road, easy to reach." />
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="rounded-3xl overflow-hidden shadow-lg h-[320px] sm:h-[380px]" style={{ backgroundColor: COLORS.baseAlt }}>
                <iframe
                  title="Smilecraft Dental Studio location"
                  src={mapsEmbedSrc}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="rounded-3xl p-7 sm:p-9" style={{ backgroundColor: COLORS.mintSoft }}>
                <div className="flex gap-3 mb-6">
                  <MapPin size={20} className="shrink-0 mt-0.5" style={{ color: COLORS.coral }} />
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: COLORS.ink }}>Address</p>
                    <p className="text-sm leading-relaxed" style={{ color: COLORS.muted }}>{CLINIC_ADDRESS}</p>
                  </div>
                </div>
                <div className="flex gap-3 mb-6">
                  <Clock size={20} className="shrink-0 mt-0.5" style={{ color: COLORS.coral }} />
                  <div className="flex-1">
                    <p className="font-semibold text-sm mb-2" style={{ color: COLORS.ink }}>Clinic Hours</p>
                    {CLINIC_HOURS.map((h) => (
                      <div key={h.day} className="flex justify-between text-sm py-1.5 border-b last:border-0" style={{ borderColor: `${COLORS.ink}15`, color: COLORS.muted }}>
                        <span>{h.day}</span>
                        <span className="font-medium" style={{ color: COLORS.charcoal }}>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-7">
                  <PrimaryButton href={mapsDirectionsLink} icon={MapPin} className="flex-1">Get Directions</PrimaryButton>
                  <SecondaryButton href={callLink} icon={Phone} className="flex-1">Call Clinic</SecondaryButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer id="contact" style={{ backgroundColor: COLORS.ink }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <SmileMark size={36} />
              <p className="font-semibold text-base" style={{ fontFamily: FONT_DISPLAY, color: COLORS.white }}>Smilecraft Dental Studio</p>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: COLORS.mint }}>
              Painless, transparent, family-first dentistry on Pur Road, Bhilwara.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full flex items-center justify-center transition-colors" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} aria-label="Instagram">
                <Instagram size={16} style={{ color: COLORS.white }} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full flex items-center justify-center transition-colors" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} aria-label="Facebook">
                <Facebook size={16} style={{ color: COLORS.white }} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full flex items-center justify-center transition-colors" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} aria-label="YouTube">
                <Youtube size={16} style={{ color: COLORS.white }} />
              </a>
            </div>
          </div>

          <div>
            <p className="font-semibold text-sm mb-4 uppercase tracking-wide" style={{ color: COLORS.white, fontFamily: FONT_MONO }}>Quick Links</p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}><a href={l.href} className="text-sm hover:opacity-70 transition-opacity" style={{ color: COLORS.mint }}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-sm mb-4 uppercase tracking-wide" style={{ color: COLORS.white, fontFamily: FONT_MONO }}>Popular Services</p>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 5).map((s) => (
                <li key={s.name} className="text-sm" style={{ color: COLORS.mint }}>{s.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-sm mb-4 uppercase tracking-wide" style={{ color: COLORS.white, fontFamily: FONT_MONO }}>Get In Touch</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 text-sm" style={{ color: COLORS.mint }}><Phone size={15} /> {CLINIC_PHONE_DISPLAY}</li>
              <li className="flex items-center gap-2.5 text-sm" style={{ color: COLORS.mint }}><MessageCircle size={15} /> WhatsApp Us</li>
              <li className="flex items-start gap-2.5 text-sm" style={{ color: COLORS.mint }}><MapPin size={15} className="mt-0.5 shrink-0" /> Pur Road, Bhilwara – 311001</li>
            </ul>
          </div>
        </div>

        <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs" style={{ color: COLORS.mint, opacity: 0.7 }}>© {new Date().getFullYear()} Smilecraft Dental Studio. All rights reserved.</p>
            <p className="text-xs" style={{ color: COLORS.mint, opacity: 0.7 }}>
              Website &amp; booking system built by <span className="font-semibold" style={{ color: COLORS.white }}>Rahul</span> — Full-Stack Developer, Bhilwara
            </p>
          </div>
        </div>
      </footer>

      {/* ================= FLOATING WHATSAPP ================= */}
      <a
        href={whatsappGeneralLink}
        target="_blank"
        rel="noreferrer"
        className="wa-pulse fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-105"
        style={{ backgroundColor: '#25D366' }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} color="#FFFFFF" fill="#FFFFFF" />
      </a>
    </div>
  );
}
