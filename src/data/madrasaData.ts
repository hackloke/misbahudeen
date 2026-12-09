export interface AdmissionEntryPoint {
  id: string;
  badge: string;
  arabicTitle: string;
  title: string;
  metaLine: string;
  summary: string;
  featured?: boolean;
  details: { label: string; value: string }[];
  buttonLabel: string;
  defaultSession: string;
}

export interface CurriculumDepartment {
  id: string;
  tabLabel: string;
  cards: {
    tier: string;
    tierColor: 'emerald' | 'amber' | 'teal';
    title: string;
    description: string;
    texts: string;
  }[];
}

export interface ScheduleRow {
  timeSlot: string;
  subjectBlock: string;
  focusNotes: string;
}

export interface TuitionPlan {
  id: string;
  kicker: string;
  title: string;
  priceDisplay: string;
  period: string;
  featured?: boolean;
  features: string[];
  buttonLabel: string;
  targetEntryId: string;
}

export interface CampusFacility {
  id: string;
  bannerTitle: string;
  title: string;
  description: string;
  image?: string;
  accent: 'emerald' | 'teal' | 'amber' | 'forest';
}

export interface SavedApplication {
  refId: string;
  studentName: string;
  gender: 'Male (Banin)' | 'Female (Banat)';
  ageOrDob: string;
  guardianName: string;
  guardianPhone: string;
  residentialAddress: string;
  entryPointId: string;
  entryPointTitle: string;
  studySession: string;
  priorLevel: string;
  submittedAt: string;
  status: 'Received — Pending Saturday Screening' | 'Assessment Scheduled' | 'Provisionally Admitted';
  screeningDate: string;
}

export const CONTACT_PHONES = '+2348166204021, +2348032457777';

export const MADRASA_IMAGES = {
  courtyard: '/src/assets/images/hero_madrasa_courtyard_1796811592953.jpg',
  quranCircle: '/src/assets/images/tahfidh_quran_circle_1796811594739.jpg',
  library: '/src/assets/images/madrasa_library_manuscripts_1796811594467.jpg',
  mosqueFacade: '/src/assets/images/campus_mosque_facade_1796811595718.jpg',
} as const;

export const HERO_OPEN_STREAMS = [
  { id: 'ibtidaiyyah', label: "1. Rawdah & Ibtida'iyyah (Ages 3–11)", status: 'Open' },
  { id: 'idadiyyah', label: "2. Al-I'dadiyyah Junior Classes (Ages 12–14)", status: 'Open' },
  { id: 'thanawiyyah', label: '3. Ath-Thanawiyyah Senior College (Ages 15–18+)', status: 'Open' },
  { id: 'alumni-scholarship', label: '4. Direct Transfer & Alumni Scholarship', status: 'Open' },
];

export const HERO_STATS = [
  { value: '59', label: 'Years of Islamic Scholarship in Ganmo' },
  { value: '2000+', label: 'Thanawiyyah Graduates' },
  { value: '3000+', label: "I'dadiyyah Classes" },
  { value: '6 Tracks', label: 'Flexible Entry Points for All Ages' },
];

export const ABOUT_PILLARS = [
  {
    arabic: 'القرآن',
    accent: 'emerald' as const,
    title: 'Tajweed & Qur’anic Recitation',
    description:
      'Phonetic precision from Qa’idah Nooraniyyah to fluent Mushaf recitation with rigorous Ahkam at-Tajweed instruction.',
  },
  {
    arabic: 'العربية',
    accent: 'amber' as const,
    title: 'Classical & Spoken Arabic',
    description:
      'Comprehensive grounding in Nahw (Grammar), Sarf (Morphology), Balaghah, and fluent Arabic conversation.',
  },
  {
    arabic: 'الفقه',
    accent: 'emerald' as const,
    title: 'Sound Creed & Jurisprudence',
    description:
      'Practical Fiqh of Worship & Transactions, Aqeedah, Hadith studies, and Prophetic Seerah rooted in moderation.',
  },
  {
    arabic: 'الأخلاق',
    accent: 'amber' as const,
    title: 'Tarbiyah & Leadership',
    description:
      'Daily mentorship in Adab (Islamic etiquette), respect for parents, community service, and public speaking (Khitabah).',
  },
];

export const CURRICULUM_DEPARTMENTS: CurriculumDepartment[] = [
  {
    id: 'quran',
    tabLabel: "1. Qur'anic Sciences & Tajweed",
    cards: [
      {
        tier: 'Foundation',
        tierColor: 'amber',
        title: "Qa'idah Nooraniyyah & Makharij",
        description:
          'Articulation points of Arabic letters, vowel harmony, and fluent reading readiness for beginners and young children.',
        texts: 'Qa’idah Nooraniyyah · Juz’ Amma Graded Primer',
      },
      {
        tier: 'Core Mastery',
        tierColor: 'emerald',
        title: 'Ahkam At-Tajweed (Tuhfatul Atfal & Jazariyyah)',
        description:
          'Theoretical and practical application of Noon Sakinah, Madd, Qalqalah, and Waqf rules in Hafs ‘an ‘Asim narration.',
        texts: 'Tuhfatul Atfal · Al-Muqaddimah al-Jazariyyah',
      },
      {
        tier: 'Specialization',
        tierColor: 'amber',
        title: 'Tilawah Mastery & Ulum al-Qur’an',
        description:
          'Fluent Mushaf recitation, selected Surah studies, and foundational Qur’anic sciences preparing students for Tafsir.',
        texts: 'Complete Mushaf Tilawah · Selected Juz’ Studies & Tafsir Intro',
      },
    ],
  },
  {
    id: 'arabic',
    tabLabel: '2. Arabic Language & Literature',
    cards: [
      {
        tier: 'Foundation',
        tierColor: 'amber',
        title: 'Reading, Khatt & Everyday Muhadathah',
        description:
          'Arabic penmanship (Naskh & Ruq’ah), foundational vocabulary building, and guided classroom dialogue.',
        texts: 'Al-Qira’ah ar-Rashidah · Durus al-Lughah',
      },
      {
        tier: 'Core Mastery',
        tierColor: 'emerald',
        title: 'Nahw (Syntax) & Sarf (Morphology)',
        description:
          'Grammatical parsing (I’rab), verb conjugation patterns, and structured essay composition in classical Arabic.',
        texts: 'Matn al-Ajurrumiyyah · An-Nahw al-Wadih · Qatr an-Nada',
      },
      {
        tier: 'Specialization',
        tierColor: 'amber',
        title: 'Balaghah, Adab & Senior Research',
        description:
          'Arabic rhetoric, classical poetry appreciation, and independent senior dissertation writing (Bahth) for university readiness.',
        texts: 'Al-Balaghah al-Wadihah · Selected Diwans & Classical Prose',
      },
    ],
  },
  {
    id: 'fiqh',
    tabLabel: '3. Fiqh, Hadith & Aqeedah',
    cards: [
      {
        tier: 'Foundation',
        tierColor: 'amber',
        title: 'Fiqh of Purification, Salah & Adhkar',
        description:
          'Step-by-step mastery of Wudu, Tayammum, congregational prayer, fasting etiquette, and daily Prophetic supplications.',
        texts: 'Mukhtasar al-Akhdari · Hisn al-Muslim',
      },
      {
        tier: 'Core Mastery',
        tierColor: 'emerald',
        title: 'Maliki Jurisprudence & Prophetic Hadith',
        description:
          'Structured study of Ibadat, Mu’amalat (transactions), Forty Hadith, and chain-of-narration principles.',
        texts: 'Al-Ashmawiyyah · Arba’un an-Nawawiyyah · Bulugh al-Maram',
      },
      {
        tier: 'Specialization',
        tierColor: 'amber',
        title: 'Usul al-Fiqh, Fara’id & Tafsir',
        description:
          'Legal theory, Islamic inheritance calculations, and verse-by-verse classical commentary of the Noble Qur’an.',
        texts: 'Risalat Ibn Abi Zayd · Tafsir al-Jalalayn · Al-Waraqat',
      },
    ],
  },
  {
    id: 'tarbiyah',
    tabLabel: '4. Tarbiyah, Khitabah & Digital Skills',
    cards: [
      {
        tier: 'Foundation',
        tierColor: 'amber',
        title: 'Prophetic Seerah & Family Adab',
        description:
          'Cultivating truthfulness, filial piety (Birr al-Walidayn), cleanliness, and brotherhood through stories of the Sahabah.',
        texts: 'Khulasat Nur al-Yaqin · Adab al-Muta’allim',
      },
      {
        tier: 'Core Mastery',
        tierColor: 'emerald',
        title: 'Khitabah (Public Speaking) & Da’wah',
        description:
          'Weekly Arabic and English sermon coaching, Friday Khutbah preparation, and structured scholarly debates.',
        texts: 'Rhetoric Practicum · Guided Weekly Minbar Workshops',
      },
      {
        tier: 'Specialization',
        tierColor: 'amber',
        title: 'Arabic Typing & Scholarly Digital Literacy',
        description:
          'Practical familiarity with Arabic keyboarding, classical text research tools, and ethical digital citizenship.',
        texts: 'Campus Computer & Research Lab Modules',
      },
    ],
  },
];

export const ADMISSION_ENTRY_POINTS: AdmissionEntryPoint[] = [
  {
    id: 'rawdah',
    badge: 'ENTRY POINT 01',
    arabicTitle: 'الرَّوْضَةُ وَالتَّمْهِيدِيّ',
    title: 'Rawdah & Tahdeeri (Preparatory)',
    metaLine: 'Ages 3 – 5 Years · Beginner Level (No Prior Experience)',
    summary:
      'A warm, joyful introduction to Islam through phonetic Arabic letters, short Surahs from Juz’ Amma, daily Adhkar (supplications), and Prophetic manners.',
    details: [
      { label: 'Entry Requirement', value: 'Birth certificate & parent registration.' },
      { label: 'Schedule Options', value: 'Weekday Afternoon or Weekend Youth.' },
      { label: 'Duration', value: '1 – 2 Years.' },
    ],
    buttonLabel: 'Apply for Rawdah Entry →',
    defaultSession: 'Weekday Afternoon (Mon–Thu · 2:30 PM – 6:15 PM)',
  },
  {
    id: 'ibtidaiyyah',
    badge: 'ENTRY POINT 02',
    arabicTitle: 'المَرْحَلَةُ الابْتِدَائِيَّةُ',
    title: "Al-Ibtida'iyyah (Primary Islamic)",
    metaLine: 'Ages 6 – 11 Years · Class 1 to 6 (Placement Available)',
    summary:
      'Structured primary Islamic education covering fluent Qur’an reading with Tajweed, foundational Arabic reading/writing, Fiqh of Salah, and Seerah.',
    details: [
      { label: 'Entry Requirement', value: 'Direct entry to Year 1 or Oral Placement for Years 2–5.' },
      { label: 'Schedule Options', value: 'Mon–Thu (2:30 PM – 6:15 PM) or Full-Time Day.' },
      { label: 'Certification', value: "Shahadah Al-Ibtida'iyyah." },
    ],
    buttonLabel: "Apply for Ibtida'iyyah Entry →",
    defaultSession: 'Weekday Afternoon (Mon–Thu · 2:30 PM – 6:15 PM)',
  },
  {
    id: 'idadiyyah',
    badge: 'ENTRY POINT 03',
    arabicTitle: 'المَرْحَلَةُ الإِعْدَادِيَّةُ',
    title: "Al-I'dadiyyah (Junior Intermediate)",
    metaLine: 'Ages 12 – 14 Years · 3-Year Intermediate Stream · ₦3,500 / Term',
    summary:
      'Designed for graduates of Ibtida’iyyah or JSS students with basic Qur’an literacy. Focuses on Nahw, Sarf, Hadith (Arba’un), Fiqh, and spoken Arabic.',
    details: [
      { label: 'Entry Requirement', value: "Ibtida'iyyah Certificate OR Entrance Assessment." },
      { label: 'Schedule Options', value: 'Afternoon Session or Full-Time Day.' },
      { label: 'Certification', value: "Shahadah Al-I'dadiyyah." },
    ],
    buttonLabel: "Apply for I'dadiyyah Entry →",
    defaultSession: 'Weekday Afternoon (Mon–Thu · 2:30 PM – 6:15 PM)',
  },
  {
    id: 'thanawiyyah',
    badge: 'ENTRY POINT 04 • SENIOR',
    arabicTitle: 'المَرْحَلَةُ الثَّانَوِيَّةُ',
    title: 'Ath-Thanawiyyah (Senior College)',
    metaLine: 'Ages 15 – 18+ Years · 3-Year Advanced Diploma · ₦5,000 / Term',
    summary:
      'Advanced Arabic & Islamic scholarship covering Usul al-Fiqh, Tafsir, Balaghah, Mustalah al-Hadith, and research thesis preparation for higher Islamic universities.',
    featured: true,
    details: [
      { label: 'Entry Requirement', value: "I'dadiyyah Certificate + Written/Oral Screening." },
      { label: 'Pathway', value: 'Direct eligibility for Islamic University admissions (NBAIS / Al-Azhar aligned).' },
      { label: 'Certification', value: "Shahadah Ath-Thanawiyyah Al-'Ulya." },
    ],
    buttonLabel: 'Apply for Thanawiyyah Entry →',
    defaultSession: 'Full-Time Day (Mon–Fri · 8:00 AM – 2:30 PM)',
  },
  {
    id: 'transfer-direct',
    badge: 'ENTRY POINT 05',
    arabicTitle: 'التَّحْوِيلُ وَالقَبُولُ المُبَاشِرُ',
    title: 'Direct Transfer & Mid-Stream Placement',
    metaLine: 'Ages 7 – 17 Years · Placed by Competency Assessment',
    summary:
      'Seamless placement for students relocating to Ganmo or transferring from another recognized Madrasa so prior Arabic and Islamic studies credits are preserved.',
    details: [
      { label: 'Entry Requirement', value: 'Previous Madrasa record & 20-minute diagnostic check.' },
      { label: 'Eligible Classes', value: "Ibtida'iyyah 2–5, I'dadiyyah 1–2, or Thanawiyyah 1." },
      { label: 'Intake Window', value: 'Start of any academic term.' },
    ],
    buttonLabel: 'Apply as Transfer Student →',
    defaultSession: 'Weekday Afternoon (Mon–Thu · 2:30 PM – 6:15 PM)',
  },
  {
    id: 'alumni-scholarship',
    badge: 'ENTRY POINT 06',
    arabicTitle: 'مِنْحَةُ الخِرِّيجِينَ لِلتَّفَوُّقِ',
    title: 'Alumni-Sponsored Scholarship Entry',
    metaLine: 'All Divisions · Sponsored by Misbaudeen Islamiy Alumni',
    summary:
      'Merit and financial-support scholarships proudly sponsored by Misbaudeen Islamiy Ganmo Alumni to assist diligent, promising students across Ibtida’iyyah, I’dadiyyah, and Thanawiyyah.',
    details: [
      { label: 'Sponsor', value: 'Misbaudeen Islamiy Ganmo Old Students / Alumni Association.' },
      { label: 'Entry Requirement', value: 'Standard oral/written placement screening & review.' },
      { label: 'Coverage', value: 'Termly tuition & essential Arabic textbooks.' },
    ],
    buttonLabel: 'Apply for Alumni Scholarship →',
    defaultSession: 'Weekday Afternoon (Mon–Thu · 2:30 PM – 6:15 PM)',
  },
];

export const ADMISSION_STEPS = [
  {
    num: '1',
    title: 'Submit Application',
    description:
      'Complete the online form below or pick up a physical form at our Ganmo administrative office.',
  },
  {
    num: '2',
    title: 'Oral Placement Check',
    description:
      'A friendly 15-minute Qur’an & Arabic level assessment so every learner is placed in the right class.',
  },
  {
    num: '3',
    title: 'Admission Offer & Slip',
    description:
      'Receive your official admission letter, class assignment, booklist, and uniform guidelines.',
  },
  {
    num: '4',
    title: 'Orientation & Resumption',
    description:
      'Attend the parent-teacher welcome briefing and commence classes with Bismillah.',
  },
];

export const SCHEDULES: Record<'afternoon' | 'fulltime' | 'weekend', ScheduleRow[]> = {
  afternoon: [
    {
      timeSlot: '2:30 PM – 2:45 PM',
      subjectBlock: 'Assembly, Adhkar & Attendance',
      focusNotes: 'Afternoon invocation & class inspection',
    },
    {
      timeSlot: '2:45 PM – 4:25 PM',
      subjectBlock: "Salatul 'Asr & Qur'an Recitation (Tilawah)",
      focusNotes: 'Congregational prayer followed by Tajweed circles',
    },
    {
      timeSlot: '4:25 PM – 5:15 PM',
      subjectBlock: 'Arabic Language (Nahw, Sarf & Muhadathah)',
      focusNotes: 'Structured level-by-level Arabic instruction',
    },
    {
      timeSlot: '5:15 PM – 6:05 PM',
      subjectBlock: 'Fiqh, Hadith, Aqeedah & Seerah',
      focusNotes: 'Interactive lessons & Thursday Khitabah practice',
    },
    {
      timeSlot: '6:05 PM – 6:15 PM',
      subjectBlock: "Closing Du'a & Safe Dismissal",
      focusNotes: 'Orderly parent/guardian pickup at the campus gate before Maghrib',
    },
  ],
  fulltime: [
    {
      timeSlot: '8:00 AM – 8:20 AM',
      subjectBlock: 'Morning Assembly & Adhkar',
      focusNotes: 'Opening Qur’an recitation, attendance & character reminder',
    },
    {
      timeSlot: '8:20 AM – 10:15 AM',
      subjectBlock: "Qur'an Recitation, Tajweed & Tafsir",
      focusNotes: 'Intensive Tilawah correction and Qur’anic commentary lectures',
    },
    {
      timeSlot: '10:15 AM – 10:45 AM',
      subjectBlock: 'Mid-Morning Recess & Maktabah Study',
      focusNotes: 'Supervised break and Arabic library reading session',
    },
    {
      timeSlot: '10:45 AM – 12:55 PM',
      subjectBlock: 'Arabic Grammar (Nahw/Sarf), Fiqh & Hadith',
      focusNotes: 'Core I’dadiyyah & Thanawiyyah diploma classes',
    },
    {
      timeSlot: '1:00 PM – 2:30 PM',
      subjectBlock: 'Dhuhr Congregation, Khitabah & Dismissal',
      focusNotes: 'Congregational Dhuhr prayer, seminar review & closing Du’a',
    },
  ],
  weekend: [
    {
      timeSlot: '8:30 AM – 8:50 AM',
      subjectBlock: 'Arrival, Adhkar & Class Allocation',
      focusNotes: 'Separate Boys’ (Banin) and Girls’ (Banat) youth wings open',
    },
    {
      timeSlot: '8:50 AM – 10:30 AM',
      subjectBlock: 'Graded Qira’ah & Tajweed Practice',
      focusNotes: 'Individual Mushaf & Qa’idah Nooraniyyah recitation listening',
    },
    {
      timeSlot: '10:30 AM – 10:55 AM',
      subjectBlock: 'Refreshment Break & Adab Circle',
      focusNotes: 'Supervised recess and practical Prophetic manners coaching',
    },
    {
      timeSlot: '10:55 AM – 12:40 PM',
      subjectBlock: 'Fiqh, Arabic Writing & Seerah Stories',
      focusNotes: 'Age-grouped Islamic studies, Wudu/Salah workshop & vocabulary',
    },
    {
      timeSlot: '12:40 PM – 1:15 PM',
      subjectBlock: 'Weekly Homework Review & Dhuhr Salah',
      focusNotes: 'Parent progress diary sign-off and congregational Dhuhr prayer',
    },
  ],
};

export const TUITION_PLANS: TuitionPlan[] = [
  {
    id: 'plan-rawdah',
    kicker: 'PREPARATORY & PRIMARY',
    title: "Rawdah & Ibtida'iyyah",
    priceDisplay: '₦2,500',
    period: '/ Term',
    features: [
      'Full Term Tuition (13 Weeks)',
      'Qa’idah, Tajweed & Foundational Arabic',
      'Termly Progress Report Card',
      'Alumni-Sponsored Scholarship Eligible',
    ],
    buttonLabel: 'Enroll Child',
    targetEntryId: 'ibtidaiyyah',
  },
  {
    id: 'plan-idadiyyah',
    kicker: 'JUNIOR INTERMEDIATE',
    title: "Al-I'dadiyyah",
    priceDisplay: '₦3,500',
    period: '/ Term',
    features: [
      'Full Term I’dadiyyah Tuition',
      'Nahw, Sarf, Hadith & Maliki Fiqh',
      'Arabic Library (Maktabah) Access',
      "Official Shahadah Al-I'dadiyyah",
    ],
    buttonLabel: "Enroll in I'dadiyyah",
    targetEntryId: 'idadiyyah',
  },
  {
    id: 'plan-thanawiyyah',
    kicker: 'SENIOR COLLEGE',
    title: 'Ath-Thanawiyyah',
    priceDisplay: '₦5,000',
    period: '/ Term',
    featured: true,
    features: [
      'Full Term Thanawiyyah Tuition',
      'Usul al-Fiqh, Tafsir, Balaghah & Research',
      'Full Shariah Library & Khitabah Coaching',
      'Official Ath-Thanawiyyah Shahadah & Alumni Scholarship Support',
    ],
    buttonLabel: 'Enroll in Thanawiyyah',
    targetEntryId: 'thanawiyyah',
  },
];

export const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    id: 'fac-masjid',
    bannerTitle: 'Central Masjid & Prayer Hall',
    title: 'Central Masjid & Halaqah',
    description:
      'Spacious carpeted prayer hall for congregational Asr/Maghrib prayers and Tajweed circles.',
    image: MADRASA_IMAGES.mosqueFacade,
    accent: 'emerald',
  },
  {
    id: 'fac-library',
    bannerTitle: 'Maktabah (Islamic Library)',
    title: 'Maktabah (Arabic Library)',
    description:
      'Stocked with classical Tafsir, Hadith compendiums, Arabic lexicons, and student study desks.',
    image: MADRASA_IMAGES.library,
    accent: 'teal',
  },
  {
    id: 'fac-classes',
    bannerTitle: 'Separate Male & Female Wings',
    title: 'Modest & Ventilated Classes',
    description:
      'Well-lit classrooms with dedicated seating wings for male and female students and modern Wudu bays.',
    image: MADRASA_IMAGES.courtyard,
    accent: 'amber',
  },
  {
    id: 'fac-haflah',
    bannerTitle: 'Annual Haflah & Convocation',
    title: 'Annual Haflah & Walimah',
    description:
      'Yearly Walimatul-Qur’an, Ramadan Tafsir series, and dignified I’dadiyyah & Thanawiyyah graduation convocation.',
    image: MADRASA_IMAGES.quranCircle,
    accent: 'forest',
  },
];

export const PARENT_TESTIMONIALS = [
  {
    quote:
      'Since enrolling my three children at Misbaudeen Islamiy, Ganmo, their Salah, respect at home, and Tajweed fluency have transformed remarkably. The afternoon timetable fits seamlessly after their conventional school.',
    name: 'Alhaja Zainab Olanrewaju',
    role: 'Parent • Ganmo Community',
  },
  {
    quote:
      'I completed both my I’dadiyyah and Thanawiyyah at Misbaudeen Islamiy before gaining admission to study Arabic & Islamic Studies at the university. The teachers treat every student like family.',
    name: 'Ustadh Ibrahim Sulyman',
    role: 'Thanawiyyah Alumnus • Class of 2023',
  },
  {
    quote:
      'As a proud alumnus of Misbaudeen Islamiy, seeing our Alumni Association sponsor tuition scholarships for bright I’dadiyyah and Thanawiyyah students keeps our 59-year legacy in Ganmo thriving.',
    name: 'Engr. Mukhtar Jimoh',
    role: 'Alumnus & Parent • Amoyo–Ganmo',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Can my child attend a regular morning primary/secondary school and still attend Misbaudeen Islamiy?',
    answer:
      'Yes. Our Weekday Afternoon Islamiyyah (2:30 PM – 6:15 PM, Mon–Thu) and Weekend Youth classes (Sat–Sun, 8:30 AM – 1:15 PM) are specifically structured around conventional schools in Ganmo, Amoyo, and Ilorin so students excel in both Islamic and Western education without clashes.',
  },
  {
    question: 'How is a transfer student placed if they already attended another Madrasa?',
    answer:
      'Transfer students complete a friendly 15–20 minute oral Qur’an recitation and Arabic proficiency check with our Academic Committee. Any prior Ibtida’iyyah or I’dadiyyah studies are credited so the student resumes seamlessly at the right class.',
  },
  {
    question: 'Do you offer school bus pickup around Ganmo, Amoyo, and Ilorin?',
    answer:
      'No. Misbaudeen Islamiy, Ganmo does not operate a school bus pickup service. Parents and guardians arrange safe drop-off and pickup directly at our Ganmo campus gate, with supervised dismissal before Maghrib.',
  },
  {
    question: 'Are scholarships available for deserving students?',
    answer:
      'Yes. Scholarships at Misbaudeen Islamiy, Ganmo are sponsored by our Alumni Association (Old Students). Eligible Ibtida’iyyah, I’dadiyyah, and Thanawiyyah learners are reviewed each session based on academic diligence, character, and financial need.',
  },
  {
    question: 'How are female students supervised on campus?',
    answer:
      'Female learners (Banat) study in dedicated, modest classrooms overseen by qualified Ustadhat, with separate ablution bays and prayer sections to preserve comfort and Islamic etiquette throughout the school day.',
  },
];

export const MASJID_SALAH_TIMES = [
  { name: 'Fajr', time: '5:35 AM', iqamah: '5:50 AM' },
  { name: 'Dhuhr', time: '1:00 PM', iqamah: '1:15 PM' },
  { name: 'Asr', time: '4:15 PM', iqamah: '4:30 PM' },
  { name: 'Maghrib', time: '6:45 PM', iqamah: '6:52 PM' },
  { name: 'Isha', time: '7:55 PM', iqamah: '8:10 PM' },
];

export const SEEDED_APPLICATIONS: SavedApplication[] = [
  {
    refId: 'MIG-1448-0104',
    studentName: 'Abdullahi Maryam Omowumi',
    gender: 'Female (Banat)',
    ageOrDob: '2011-05-12',
    guardianName: 'Alhaji Yusuf Abdullahi',
    guardianPhone: '+2348166204021',
    residentialAddress: 'Off Amoyo Road, Ganmo, Kwara State',
    entryPointId: 'thanawiyyah',
    entryPointTitle: 'Ath-Thanawiyyah (Senior College)',
    studySession: 'Full-Time Day (Mon–Fri · 8:00 AM – 2:30 PM)',
    priorLevel: "Completed I'dadiyyah Certificate",
    submittedAt: '2026-06-20',
    status: 'Assessment Scheduled',
    screeningDate: 'Saturday · 10:00 AM (Ganmo Campus)',
  },
  {
    refId: 'MIG-1448-0219',
    studentName: 'Kareem Ibrahim Adeyemi',
    gender: 'Male (Banin)',
    ageOrDob: '2013-09-03',
    guardianName: 'Alhaja Ramat Adeyemi',
    guardianPhone: '+2348032457777',
    residentialAddress: 'Sawmill Area, Ilorin, Kwara State',
    entryPointId: 'idadiyyah',
    entryPointTitle: "Al-I'dadiyyah (Junior Intermediate)",
    studySession: 'Weekday Afternoon (Mon–Thu · 2:30 PM – 6:15 PM)',
    priorLevel: "Fluent Mushaf Reader (Completed Ibtida'iyyah)",
    submittedAt: '2026-06-24',
    status: 'Provisionally Admitted',
    screeningDate: "Completed — Placed in I'dadiyyah Year 1",
  },
];
