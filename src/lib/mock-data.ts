import {
  AppNotification,
  AttendanceRecord,
  AuditLog,
  Batch,
  Course,
  Enquiry,
  Enrolment,
  LiveClass,
  Question,
  SiteContent,
  StudyMaterial,
  TestAttempt,
  TestItem,
  User,
} from "./types";

const now = new Date();
function addHours(h: number): string {
  return new Date(now.getTime() + h * 3600_000).toISOString();
}
function addMinutes(m: number): string {
  return new Date(now.getTime() + m * 60_000).toISOString();
}
function addDays(d: number): string {
  return new Date(now.getTime() + d * 86400_000).toISOString();
}

export const INITIAL_USERS: User[] = [
  {
    id: "usr-admin-1",
    name: "Supriya Gaikwad",
    email: "supriya@takshstudies.com",
    phone: "+91 98201 44510",
    role: "admin",
    status: "active",
    emailVerifiedAt: "2026-10-01T08:00:00Z",
    createdAt: "2026-10-01T08:00:00Z",
    avatarInitials: "SG",
    city: "Mumbai",
    notificationPrefs: {
      classReminders: true,
      testReminders: true,
      resultAlerts: true,
      generalNotices: true,
      emailEnabled: true,
    },
  },
  {
    id: "usr-student-1",
    name: "Rohan Sharma",
    email: "rohan.sharma@example.in",
    phone: "+91 98765 21043",
    role: "student",
    status: "active",
    emailVerifiedAt: "2026-11-12T10:15:00Z",
    createdAt: "2026-11-12T10:10:00Z",
    avatarInitials: "RS",
    dateOfBirth: "2001-04-18",
    city: "Mumbai",
    notificationPrefs: {
      classReminders: true,
      testReminders: true,
      resultAlerts: true,
      generalNotices: true,
      emailEnabled: true,
    },
  },
  {
    id: "usr-student-2",
    name: "Ananya Deshmukh",
    email: "ananya.d@example.in",
    phone: "+91 97654 88321",
    role: "student",
    status: "active",
    emailVerifiedAt: "2026-11-14T09:00:00Z",
    createdAt: "2026-11-14T08:52:00Z",
    avatarInitials: "AD",
    dateOfBirth: "1999-08-22",
    city: "New Delhi",
    notificationPrefs: {
      classReminders: true,
      testReminders: true,
      resultAlerts: true,
      generalNotices: true,
      emailEnabled: true,
    },
  },
  {
    id: "usr-student-3",
    name: "Vikram Kulkarni",
    email: "vikram.k@example.in",
    phone: "+91 91234 55678",
    role: "student",
    status: "active",
    emailVerifiedAt: "2026-11-18T14:20:00Z",
    createdAt: "2026-11-18T14:15:00Z",
    avatarInitials: "VK",
    dateOfBirth: "1997-01-09",
    city: "Bengaluru",
    notificationPrefs: {
      classReminders: true,
      testReminders: true,
      resultAlerts: false,
      generalNotices: true,
      emailEnabled: true,
    },
  },
  {
    id: "usr-student-4",
    name: "Meera Joshi",
    email: "meera.joshi@example.in",
    phone: "+91 99876 34210",
    role: "student",
    status: "active",
    emailVerifiedAt: "2026-11-22T11:30:00Z",
    createdAt: "2026-11-22T11:25:00Z",
    avatarInitials: "MJ",
    dateOfBirth: "2002-12-03",
    city: "Kolkata",
    notificationPrefs: {
      classReminders: true,
      testReminders: true,
      resultAlerts: true,
      generalNotices: true,
      emailEnabled: true,
    },
  },
  {
    id: "usr-student-5",
    name: "Kabir Verma",
    email: "kabir.verma@example.in",
    phone: "+91 98111 77654",
    role: "student",
    status: "blocked",
    emailVerifiedAt: "2026-11-05T16:00:00Z",
    createdAt: "2026-11-05T15:50:00Z",
    avatarInitials: "KV",
    dateOfBirth: "1998-06-14",
    city: "Delhi",
    notificationPrefs: {
      classReminders: false,
      testReminders: false,
      resultAlerts: false,
      generalNotices: false,
      emailEnabled: false,
    },
  },
];

export const INITIAL_COURSES: Course[] = [
  {
    id: "crs-1",
    slug: "art-law-authentication-provenance",
    title: "Art Law, Authentication & Provenance",
    subtitle:
      "Understand who owns an artwork, how its authenticity is established and what protects its value.",
    category: "Art Law",
    level: "Intermediate",
    mode: "Live",
    description:
      "This six-week intensive certificate programme offers an interdisciplinary understanding of Art Law, bringing together intellectual property, copyright, contract law, authentication, provenance, art transactions and artist estate management. The programme combines legal concepts with real-world applications to help participants understand the legal challenges and responsibilities associated with the art industry.",
    teacher: "Supriya Gaikwad",
    teacherRole: "Founder",
    duration: "6 weeks, 12 sessions",
    fee: 24999,
    featured: true,
    status: "published",
    accentColor: "#0B2E1F",
    image: "/images/art-law.jpg",
    studentsCount: 28,
    highlights: [
      "12 live online sessions · 24 learning hours (Saturdays & Sundays)",
      "Real-world art law case studies and legal agreement analysis",
      "Practical exercises in authentication and provenance documentation",
      "Certificate of Completion from TAKSH – School of Applied Studies",
    ],
    syllabus: [
      {
        id: "syl-1",
        title: "Week 1 – Foundations of Art Law",
        weeks: "Week 1",
        topics: [
          "Introduction to Art Law and the Global art market",
          "Understanding copyright and intellectual property",
          "Moral rights and ownership of artworks",
        ],
      },
      {
        id: "syl-2",
        title: "Week 2 – Artist Representation & Legal Agreements",
        weeks: "Week 2",
        topics: [
          "Artist-gallery relationships",
          "Licensing and commission agreements",
          "Ownership, contractual rights and obligations",
        ],
      },
      {
        id: "syl-3",
        title: "Week 3 – Authentication & Provenance",
        weeks: "Week 3",
        topics: [
          "Understanding artwork authentication",
          "Provenance research and documentation",
          "Authentication certificates and due diligence",
        ],
      },
      {
        id: "syl-4",
        title: "Week 4 – Art Transactions, Fraud & Legal Liability",
        weeks: "Week 4",
        topics: [
          "Legal aspects of buying and selling artworks",
          "Forgery, counterfeit art and misrepresentation",
          "Legal risks and liabilities in art transactions",
        ],
      },
      {
        id: "syl-5",
        title: "Week 5 – Artist Estates & Legacy Management",
        weeks: "Week 5",
        topics: [
          "Copyright inheritance and succession",
          "Artist estates and family governance",
          "Art-related disputes and landmark legal cases",
        ],
      },
      {
        id: "syl-6",
        title: "Week 6 – Indian Art Law & Practical Applications",
        weeks: "Week 6",
        topics: [
          "Indian legal framework governing art",
          "Comparative perspectives on international Art Law",
          "Practical legal documentation and case studies",
        ],
      },
    ],
    careerOpportunities: [
      {
        title: "Art Law & IP Practice",
        description:
          "Advise artists, galleries, and collectors on copyright, moral rights, licensing, and art-related disputes.",
      },
      {
        title: "Auction Houses & Galleries",
        description:
          "Support consignment agreements, sale terms, compliance, and transaction due diligence.",
      },
      {
        title: "Provenance & Authentication Research",
        description:
          "Conduct ownership-history research, documentation audits, and authenticity verification.",
      },
      {
        title: "Museums & Cultural Institutions",
        description:
          "Work on acquisitions, loan agreements, cultural heritage compliance, and collections governance.",
      },
      {
        title: "Artist Estates & Legacy Management",
        description:
          "Manage copyright succession, family governance, estate documentation, and foundation stewardship.",
      },
      {
        title: "Art Advisory & Valuation",
        description:
          "Guide acquisitions, risk assessments, and title checks for private buyers and institutional patrons.",
      },
      {
        title: "Private & Corporate Art Collections",
        description:
          "Oversee collection policies, insurance, contracts, and long-term stewardship frameworks.",
      },
    ],
    faqs: [
      {
        question: "Who should attend this programme?",
        answer:
          "This programme is designed for artists and emerging creative professionals, art students and graduates, art curators and exhibition professionals, and lawyers and law students interested in Art Law.",
      },
      {
        question: "What is the schedule and format?",
        answer:
          "6 weeks, 12 live online sessions (24 learning hours) held on Saturdays and Sundays. Programme investment is ₹24,999.",
      },
      {
        question: "Will I receive a certificate?",
        answer:
          "Yes. Participants who fulfil the programme's attendance and assessment requirements receive a Certificate of Completion from TAKSH – School of Applied Studies.",
      },
    ],
    createdAt: "2026-10-05T09:00:00Z",
  },
  {
    id: "crs-2",
    slug: "art-business-entrepreneurship",
    title: "Art Business & Entrepreneurship",
    subtitle:
      "Learn how art is priced, sold and built into a lasting business.",
    category: "Art Business",
    level: "Intermediate",
    mode: "Live",
    description:
      "Built for MBA candidates, gallery directors, art advisors, and culturally minded investors. Dissect how art acquires financial and symbolic value — from studio pricing and art fair economics to auction guarantees, advisory retainers, and South Asian market trends.",
    teacher: "Supriya Gaikwad",
    teacherRole: "Founder",
    duration: "6 weeks",
    fee: 16500,
    featured: false,
    status: "published",
    accentColor: "#0B2E1F",
    image: "/images/art-market.jpg",
    studentsCount: 34,
    highlights: [
      "Auction catalogue & hammer-price analysis workshops",
      "Art fair ROI modelling (India Art Fair, Basel, Frieze)",
      "Live mock-auction negotiation exercise",
      "Faculty feedback on your gallery/advisory brief",
    ],
    syllabus: [
      {
        id: "syl-2a",
        title: "Anatomy of the Global & Indian Art Market",
        weeks: "Weeks 1–2",
        topics: [
          "Primary galleries vs. secondary auction houses",
          "Price discovery, waiting lists & scarcity mechanics",
          "Opaque markets & asymmetric information",
        ],
      },
      {
        id: "syl-2b",
        title: "Valuation, Guarantees & Art as an Asset",
        weeks: "Weeks 3–4",
        topics: [
          "Comparable sales & condition adjustments",
          "Auction guarantees, third-party backing & liquidity",
          "Estate planning & fractional ownership realities",
        ],
      },
      {
        id: "syl-2c",
        title: "Building a Commercial Gallery or Advisory",
        weeks: "Weeks 5–6",
        topics: [
          "Client acquisition & collector cultivation",
          "Exhibition budgets & fair economics",
          "Capstone strategy presentation",
        ],
      },
    ],
    faqs: [
      {
        question: "Is this useful for BFA/MFA artists thinking commercially?",
        answer:
          "Yes. Understanding how galleries price, position, and place work is essential for artists negotiating representation.",
      },
    ],
    createdAt: "2026-10-12T09:00:00Z",
  },
  {
    id: "crs-3",
    slug: "curatorial-practice-exhibition-making",
    title: "Curatorial Practice & Exhibition Making",
    subtitle:
      "From thesis to gallery wall: spatial narrative, artist studio visits, catalogue essays, and institutional programming.",
    category: "Curatorial",
    level: "Intermediate",
    mode: "Hybrid",
    description:
      "A boutique atelier designed for BFA and MFA students, independent curators, and museum researchers. Move beyond theory into real exhibition architecture — writing sharp curatorial statements, managing loan requests, working with artists, and designing public programs.",
    teacher: "Supriya Gaikwad",
    teacherRole: "Founder",
    duration: "8 weeks",
    fee: 15000,
    featured: false,
    status: "draft",
    accentColor: "#023A25",
    image: "/images/curatorial.jpg",
    studentsCount: 22,
    highlights: [
      "Studio critique & exhibition proposal review",
      "Real budget, floorplan & loan-agreement dossiers",
      "Catalogue essay editing clinic",
      "Small cohort limited to 20 participants",
    ],
    syllabus: [
      {
        id: "syl-3a",
        title: "Research, Thesis & Artist Selection",
        weeks: "Weeks 1–2",
        topics: [
          "Formulating a defensible curatorial thesis",
          "Conducting meaningful studio visits",
          "Archival research & visual editing",
        ],
      },
      {
        id: "syl-3b",
        title: "Space, Sequencing & Production",
        weeks: "Weeks 3–5",
        topics: [
          "Gallery pacing, lighting & sightlines",
          "Exhibition budgets, fabrication & shipping",
          "Institutional & private loan protocols",
        ],
      },
      {
        id: "syl-3c",
        title: "Writing, Mediation & Public Programs",
        weeks: "Weeks 6–8",
        topics: [
          "Wall texts that clarify rather than obscure",
          "Commissioning catalogue essays",
          "Final exhibition pitch & jury critique",
        ],
      },
    ],
    faqs: [
      {
        question: "Will I leave with a portfolio-ready proposal?",
        answer:
          "Yes. Every fellow submits a complete exhibition dossier — thesis, checklist, floorplan, budget, and wall text — with written director remarks.",
      },
    ],
    createdAt: "2026-10-18T09:00:00Z",
  },
  {
    id: "crs-4",
    slug: "private-collecting-valuation-acquisitions",
    title: "Private Collecting: Valuation & Acquisitions",
    subtitle:
      "How serious collectors evaluate quality, verify authenticity, negotiate terms, and steward a lasting collection.",
    category: "Collecting",
    level: "Beginner",
    mode: "Live",
    description:
      "Designed for first-time patrons, family offices, and established collectors refining their focus. Learn the quiet disciplines behind enduring collections: eye training, conservation, framing, documentation, auction bidding strategy, and legacy planning.",
    teacher: "Supriya Gaikwad",
    teacherRole: "Founder",
    duration: "5 weeks",
    fee: 19500,
    featured: false,
    status: "draft",
    accentColor: "#023A25",
    image: "/images/unsplash-sculpture.jpg",
    studentsCount: 19,
    highlights: [
      "Discreet, peer-level discussion format",
      "Condition report & conservation checklists",
      "Cataloguing & museum-loan frameworks",
      "Live Q&A on active acquisition dilemmas",
    ],
    syllabus: [
      {
        id: "syl-4a",
        title: "Vision, Focus & Eye Training",
        weeks: "Weeks 1–2",
        topics: ["Defining a collecting thesis", "Reading quality across mediums", "Primary vs. secondary buying"],
      },
      {
        id: "syl-4b",
        title: "Acquisition, Care & Legacy",
        weeks: "Weeks 3–5",
        topics: ["Auction bidding discipline", "Climate, lighting & conservation", "Cataloguing & succession"],
      },
    ],
    faqs: [],
    createdAt: "2026-11-01T09:00:00Z",
  },
  {
    id: "crs-5",
    slug: "copyright-resale-rights-digital-art",
    title: "Copyright, Resale Rights & Digital Art Law",
    subtitle:
      "Moral rights, licensing, AI-generated imagery, estate administration, and protecting visual artists' IP.",
    category: "Art Law",
    level: "Advanced",
    mode: "Recorded",
    description:
      "A focused self-paced seminar for IP lawyers, studios, MFA graduates, and creative founders navigating copyright infringement, artist resale royalties, digital reproduction rights, and generative AI disputes.",
    teacher: "Supriya Gaikwad",
    teacherRole: "Founder",
    duration: "4 weeks",
    fee: 9500,
    featured: false,
    status: "draft",
    accentColor: "#023A25",
    image: "/images/unsplash-studio.jpg",
    studentsCount: 41,
    highlights: [
      "Recorded HD seminars with downloadable case briefs",
      "Sample licensing & reproduction agreements",
      "Self-paced assessment with faculty-reviewed essay",
    ],
    syllabus: [
      {
        id: "syl-5a",
        title: "Authorship, Moral Rights & Licensing",
        weeks: "Weeks 1–2",
        topics: ["Copyright in visual & sculptural works", "Artist resale rights (droit de suite)", "Gallery & brand collaborations"],
      },
      {
        id: "syl-5b",
        title: "AI, Digital Editions & Estates",
        weeks: "Weeks 3–4",
        topics: ["Training data & infringement debates", "Digital editions & smart-contract myths", "Managing artist estates"],
      },
    ],
    faqs: [],
    createdAt: "2026-11-04T09:00:00Z",
  },
  {
    id: "crs-6",
    slug: "patronage-philanthropy-museum-governance",
    title: "Patronage, Foundations & Museum Governance",
    subtitle:
      "Structuring private art trusts, endowment governance, and institutional philanthropy.",
    category: "Art Business",
    level: "Advanced",
    mode: "Live",
    description:
      "Upcoming boutique cohort exploring private museum foundations, board governance, conflict-of-interest ethics, and cross-border cultural philanthropy.",
    teacher: "Supriya Gaikwad",
    teacherRole: "Founder",
    duration: "6 weeks",
    fee: 22000,
    featured: false,
    status: "draft",
    accentColor: "#023A25",
    studentsCount: 0,
    highlights: ["Trust structuring", "Museum board ethics"],
    syllabus: [],
    faqs: [],
    createdAt: "2026-12-10T09:00:00Z",
  },
];

export const INITIAL_BATCHES: Batch[] = [
  {
    id: "bat-1",
    courseId: "crs-1",
    name: "Winter Seminar · Cohort IV",
    startDate: "2027-01-09",
    endDate: "2027-02-21",
    scheduleText: "Saturday & Sunday · 6:30 PM – 8:00 PM IST",
    capacity: 25,
    enrolledCount: 19,
    status: "active",
  },
  {
    id: "bat-2",
    courseId: "crs-2",
    name: "Spring Intensive · Cohort III",
    startDate: "2027-01-16",
    endDate: "2027-02-27",
    scheduleText: "Sat · 11:00 AM – 1:00 PM IST",
    capacity: 25,
    enrolledCount: 17,
    status: "upcoming",
  },
  {
    id: "bat-3",
    courseId: "crs-3",
    name: "Curatorial Atelier · Cohort II",
    startDate: "2027-01-20",
    endDate: "2027-03-17",
    scheduleText: "Wed · 7:00 PM – 8:45 PM IST",
    capacity: 20,
    enrolledCount: 14,
    status: "upcoming",
  },
  {
    id: "bat-4",
    courseId: "crs-4",
    name: "Collectors Roundtable · Cohort I",
    startDate: "2027-02-02",
    endDate: "2027-03-09",
    scheduleText: "Tue · 7:30 PM – 9:00 PM IST",
    capacity: 15,
    enrolledCount: 9,
    status: "upcoming",
  },
];

export const INITIAL_ENROLMENTS: Enrolment[] = [
  {
    id: "enr-1",
    userId: "usr-student-1",
    batchId: "bat-1",
    courseId: "crs-1",
    status: "approved",
    enrolledAt: "2026-12-01T09:30:00Z",
    studentName: "Rohan Sharma",
    studentEmail: "rohan.sharma@example.in",
  },
  {
    id: "enr-2",
    userId: "usr-student-1",
    batchId: "bat-2",
    courseId: "crs-2",
    status: "approved",
    enrolledAt: "2026-12-04T11:15:00Z",
    studentName: "Rohan Sharma",
    studentEmail: "rohan.sharma@example.in",
  },
  {
    id: "enr-3",
    userId: "usr-student-2",
    batchId: "bat-1",
    courseId: "crs-1",
    status: "pending",
    enrolledAt: "2026-12-23T14:20:00Z",
    studentName: "Ananya Deshmukh",
    studentEmail: "ananya.d@example.in",
  },
  {
    id: "enr-4",
    userId: "usr-student-3",
    batchId: "bat-3",
    courseId: "crs-3",
    status: "pending",
    enrolledAt: "2026-12-24T06:45:00Z",
    studentName: "Vikram Kulkarni",
    studentEmail: "vikram.k@example.in",
  },
  {
    id: "enr-5",
    userId: "usr-student-4",
    batchId: "bat-1",
    courseId: "crs-1",
    status: "approved",
    enrolledAt: "2026-12-02T08:00:00Z",
    studentName: "Meera Joshi",
    studentEmail: "meera.joshi@example.in",
  },
];

export const INITIAL_MATERIALS: StudyMaterial[] = [
  {
    id: "mat-1",
    courseId: "crs-1",
    title: "Annotated Gallery Consignment Agreement (India)",
    type: "PDF",
    size: "1.9 MB",
    uploadedAt: addDays(-6),
  },
  {
    id: "mat-2",
    courseId: "crs-1",
    title: "Case Dossier: Provenance & Good-Faith Purchaser",
    type: "Notes",
    size: "2.4 MB",
    uploadedAt: addDays(-3),
  },
  {
    id: "mat-3",
    courseId: "crs-1",
    title: "Antiquities Export Compliance Checklist",
    type: "Worksheet",
    size: "840 KB",
    uploadedAt: addDays(-1),
  },
  {
    id: "mat-4",
    courseId: "crs-2",
    title: "South Asian Auction Hammer-Price Compendium",
    type: "Slides",
    size: "4.6 MB",
    uploadedAt: addDays(-4),
  },
];

export const INITIAL_CLASSES: LiveClass[] = [
  {
    id: "cls-1",
    courseId: "crs-1",
    batchId: "bat-1",
    title: "Provenance Red Flags & Private Treaty Due Diligence",
    topic: "Examining disputed exhibition histories, invoices, and title warranties",
    startsAt: addMinutes(7),
    durationMin: 90,
    zoomMeetingId: "842 9104 3328",
    status: "scheduled",
    instructor: "Supriya Gaikwad",
    attendanceCount: 0,
    totalEnrolled: 19,
  },
  {
    id: "cls-2",
    courseId: "crs-2",
    batchId: "bat-2",
    title: "Primary Pricing vs. Secondary Auction Guarantees",
    topic: "How galleries defend prices and auction houses de-risk flagship lots",
    startsAt: addHours(26),
    durationMin: 120,
    zoomMeetingId: "871 4402 9155",
    status: "scheduled",
    instructor: "Supriya Gaikwad",
    attendanceCount: 0,
    totalEnrolled: 17,
  },
  {
    id: "cls-3",
    courseId: "crs-3",
    batchId: "bat-3",
    title: "Writing Exhibition Wall Texts & Curatorial Essays",
    topic: "Live editing session on clarity, tone, and scholarly rigor",
    startsAt: addDays(3),
    durationMin: 105,
    zoomMeetingId: "899 2210 6412",
    status: "scheduled",
    instructor: "Supriya Gaikwad",
    attendanceCount: 0,
    totalEnrolled: 14,
  },
  {
    id: "cls-4",
    courseId: "crs-1",
    batchId: "bat-1",
    title: "Drafting Artist–Gallery Consignment Agreements",
    topic: "Commission splits, exclusivity windows, reserves & termination clauses",
    startsAt: addDays(-2),
    durationMin: 90,
    zoomMeetingId: "810 3392 7781",
    status: "completed",
    recordingUrl: "https://takshstudies.com/recordings/cls-4",
    recordingDuration: "1h 28m",
    instructor: "Supriya Gaikwad",
    attendanceCount: 18,
    totalEnrolled: 19,
  },
  {
    id: "cls-5",
    courseId: "crs-2",
    batchId: "bat-2",
    title: "Economics of International Art Fairs",
    topic: "Booth costs, VIP previews, placement strategies & ROI benchmarks",
    startsAt: addDays(-5),
    durationMin: 90,
    zoomMeetingId: "805 6621 9024",
    status: "completed",
    recordingUrl: "https://takshstudies.com/recordings/cls-5",
    recordingDuration: "1h 32m",
    instructor: "Supriya Gaikwad",
    attendanceCount: 16,
    totalEnrolled: 17,
  },
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  {
    id: "att-1",
    classId: "cls-4",
    userId: "usr-student-1",
    studentName: "Rohan Sharma",
    joinedAt: addDays(-2),
    leftAt: addDays(-2),
    minutesPresent: 88,
    status: "present",
  },
  {
    id: "att-2",
    classId: "cls-4",
    userId: "usr-student-4",
    studentName: "Meera Joshi",
    joinedAt: addDays(-2),
    leftAt: addDays(-2),
    minutesPresent: 85,
    status: "present",
  },
  {
    id: "att-3",
    classId: "cls-4",
    userId: "usr-student-2",
    studentName: "Ananya Deshmukh",
    joinedAt: addDays(-2),
    leftAt: addDays(-2),
    minutesPresent: 44,
    status: "partial",
  },
];

export const INITIAL_QUESTIONS: Question[] = [
  {
    id: "q-1",
    courseId: "crs-1",
    type: "single_choice",
    text: "Under India's Antiquities and Art Treasures Act, 1972, how old must a painting generally be to qualify as an antiquity?",
    subject: "Heritage Law",
    difficulty: "Easy",
    marks: 4,
    negativeMarks: 1,
    options: [
      { id: "q1-a", text: "50 years", isCorrect: false },
      { id: "q1-b", text: "75 years", isCorrect: false },
      { id: "q1-c", text: "100 years", isCorrect: true },
      { id: "q1-d", text: "125 years", isCorrect: false },
    ],
    usedInSubmittedTest: false,
    createdAt: "2026-11-20T10:00:00Z",
  },
  {
    id: "q-2",
    courseId: "crs-1",
    type: "multiple_choice",
    text: "Which clauses are essential in a gallery–artist consignment agreement to prevent post-sale disputes?",
    subject: "Contracts",
    difficulty: "Medium",
    marks: 4,
    negativeMarks: 1,
    options: [
      { id: "q2-a", text: "Clear commission split and payment timeline", isCorrect: true },
      { id: "q2-b", text: "Insurance responsibility during transit and exhibition", isCorrect: true },
      { id: "q2-c", text: "Verbal-only extension of exclusivity", isCorrect: false },
      { id: "q2-d", text: "Return-of-unsold-works condition protocol", isCorrect: true },
    ],
    usedInSubmittedTest: false,
    createdAt: "2026-11-21T10:00:00Z",
  },
  {
    id: "q-3",
    courseId: "crs-1",
    type: "true_false",
    text: "Possession of an artwork alone guarantees legal title in a cross-border private treaty acquisition.",
    subject: "Provenance",
    difficulty: "Easy",
    marks: 2,
    negativeMarks: 0.5,
    options: [
      { id: "q3-t", text: "True", isCorrect: false },
      { id: "q3-f", text: "False", isCorrect: true },
    ],
    usedInSubmittedTest: true,
    createdAt: "2026-11-22T10:00:00Z",
  },
  {
    id: "q-4",
    courseId: "crs-2",
    type: "numeric",
    text: "An auction lot hammers at ₹10,00,000 with a 20% buyer's premium (excluding GST). Enter the total invoice amount before tax in INR.",
    subject: "Valuation",
    difficulty: "Easy",
    marks: 4,
    negativeMarks: 0,
    numericAnswer: "1200000",
    usedInSubmittedTest: false,
    createdAt: "2026-11-23T10:00:00Z",
  },
  {
    id: "q-5",
    courseId: "crs-1",
    type: "written",
    text: "A collector is offered an unsigned modern Indian canvas via an intermediary with a gap in provenance between 1978 and 2004. Draft a concise 5-point due-diligence checklist before advising purchase.",
    subject: "Provenance",
    difficulty: "Hard",
    marks: 6,
    negativeMarks: 0,
    modelAnswer:
      "Key points: (1) Written seller identity & authority warranty, (2) Registry checks (Art Loss Register / INTERPOL), (3) Exhibition/catalogue raisonné verification, (4) Technical condition & pigment inspection, (5) Export/import permits and escrow payment terms.",
    usedInSubmittedTest: false,
    createdAt: "2026-11-24T10:00:00Z",
  },
];

export const INITIAL_TESTS: TestItem[] = [
  {
    id: "tst-1",
    title: "Art Law & Provenance — Cohort Assessment",
    courseId: "crs-1",
    batchId: "bat-1",
    description:
      "Scenario-based evaluation covering antiquity law, consignment agreements, title risk, auction invoices, and a written due-diligence brief.",
    startsAt: addHours(-2),
    endsAt: addHours(12),
    durationMin: 35,
    totalMarks: 20,
    passingMarks: 10,
    negativeMarkingEnabled: true,
    status: "live",
    resultsPublishedAt: null,
    questionIds: ["q-1", "q-2", "q-3", "q-4", "q-5"],
    instructions: [
      "Your timer begins once you click Start Test and is tracked server-side.",
      "Every response saves automatically as you write or select.",
      "Negative marking applies to objective items as indicated.",
      "Written memoranda are graded individually by faculty before ranks are published.",
    ],
  },
  {
    id: "tst-2",
    title: "Art Market Pricing & Strategy Brief",
    courseId: "crs-2",
    batchId: "bat-2",
    description: "Scheduled evaluation on primary gallery pricing, fair economics, and auction guarantees.",
    startsAt: addDays(4),
    endsAt: addDays(5),
    durationMin: 45,
    totalMarks: 20,
    passingMarks: 10,
    negativeMarkingEnabled: false,
    status: "scheduled",
    resultsPublishedAt: null,
    questionIds: ["q-2", "q-4", "q-5"],
    instructions: [
      "Questions remain sealed until the scheduled start window.",
      "Review the South Asian auction compendium before starting.",
    ],
  },
  {
    id: "tst-3",
    title: "Consignment & Title Diagnostic",
    courseId: "crs-1",
    batchId: "bat-1",
    description: "Evaluated cohort diagnostic with published scores, standings, and faculty commentary.",
    startsAt: addDays(-6),
    endsAt: addDays(-5),
    durationMin: 25,
    totalMarks: 16,
    passingMarks: 8,
    negativeMarkingEnabled: false,
    status: "completed",
    resultsPublishedAt: addDays(-4),
    questionIds: ["q-1", "q-3", "q-4", "q-5"],
    instructions: ["Results and written critiques have been published."],
  },
];

export const INITIAL_ATTEMPTS: TestAttempt[] = [
  {
    id: "atm-1",
    testId: "tst-3",
    userId: "usr-student-1",
    studentName: "Rohan Sharma",
    startedAt: addDays(-6),
    submittedAt: addDays(-6),
    score: 14,
    totalMarks: 16,
    rank: 2,
    totalParticipants: 18,
    status: "evaluated",
    teacherRemark:
      "Crisp legal reasoning and practical commercial judgment. Add explicit escrow release triggers in your final diligence memo.",
    answers: [
      { questionId: "q-1", answer: "q1-c", marksAwarded: 4, remark: "Correct" },
      { questionId: "q-3", answer: "q3-f", marksAwarded: 2, remark: "Correct" },
      { questionId: "q-4", answer: "1200000", marksAwarded: 4, remark: "Correct" },
      {
        questionId: "q-5",
        answer:
          "Verify seller ownership and authority, run stolen-art registry checks, inspect catalogue raisonné and archival exhibition entries, commission a conservator report, and tie funds to escrow pending permits.",
        marksAwarded: 4,
        remark: "Strong checklist; include export license verification explicitly.",
      },
    ],
  },
  {
    id: "atm-2",
    testId: "tst-1",
    userId: "usr-student-4",
    studentName: "Meera Joshi",
    startedAt: addHours(-1),
    submittedAt: addMinutes(-25),
    score: 12,
    totalMarks: 20,
    status: "submitted",
    answers: [
      { questionId: "q-1", answer: "q1-c", marksAwarded: 4 },
      { questionId: "q-2", answer: ["q2-a", "q2-b", "q2-d"], marksAwarded: 4 },
      { questionId: "q-3", answer: "q3-f", marksAwarded: 2 },
      { questionId: "q-4", answer: "1200000", marksAwarded: 4 },
      {
        questionId: "q-5",
        answer:
          "Request signed provenance affidavits, verify with the artist's estate, inspect physical canvas aging, cross-check INTERPOL database, and include a rescission clause.",
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "not-1",
    type: "class_reminder",
    title: "Seminar begins in 7 minutes",
    body: "Provenance Red Flags & Private Treaty Due Diligence is opening soon. Your Join link is unlocked under Class Schedule.",
    audience: "batch",
    audienceLabel: "Winter Seminar · Cohort IV",
    sendAt: addMinutes(-8),
    emailSent: true,
    read: false,
    senderName: "TAKSH Desk",
  },
  {
    id: "not-2",
    type: "test_scheduled",
    title: "Assessment Open: Art Law & Provenance",
    body: "You have 35 minutes once initiated. Written memoranda will be reviewed by faculty before publication.",
    audience: "batch",
    audienceLabel: "Winter Seminar · Cohort IV",
    sendAt: addHours(-2),
    emailSent: true,
    read: false,
    senderName: "Supriya Gaikwad",
  },
  {
    id: "not-3",
    type: "result_published",
    title: "Published: Consignment & Title Diagnostic",
    body: "You scored 14/16 and placed #2 in Cohort IV. Open Results for full commentary.",
    audience: "batch",
    audienceLabel: "Winter Seminar · Cohort IV",
    sendAt: addDays(-4),
    emailSent: true,
    read: true,
    senderName: "Supriya Gaikwad",
  },
  {
    id: "not-4",
    type: "material_added",
    title: "New dossier added to your reading room",
    body: "Antiquities Export Compliance Checklist is now available under My Courses.",
    audience: "course",
    audienceLabel: "Art Law, Provenance & Cultural Heritage",
    sendAt: addDays(-1),
    emailSent: false,
    read: true,
    senderName: "Supriya Gaikwad",
  },
];

export const INITIAL_ENQUIRIES: Enquiry[] = [
  {
    id: "enq-1",
    name: "Devika Singhania",
    email: "devika@example.in",
    phone: "+91 98450 22319",
    courseInterest: "Private Collecting: Valuation & Acquisitions",
    message:
      "I advise a family office looking to formalize our contemporary South Asian acquisitions. Would love details on Cohort I seats.",
    createdAt: addHours(-5),
    status: "new",
  },
  {
    id: "enq-2",
    name: "Arjun Rao",
    email: "arjun.rao@example.in",
    phone: "+91 97012 88432",
    courseInterest: "Art Law, Provenance & Cultural Heritage",
    message:
      "I am a final-year LLB student in Bengaluru. Are recordings retained if a seminar overlaps with moot court dates?",
    createdAt: addDays(-1),
    status: "contacted",
  },
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: "log-1",
    adminName: "Supriya Gaikwad",
    action: "Published Results",
    recordType: "Result",
    recordId: "tst-3",
    oldValue: "status: draft",
    newValue: "status: published (18 fellows)",
    createdAt: addDays(-4),
  },
  {
    id: "log-2",
    adminName: "Supriya Gaikwad",
    action: "Scheduled Seminar",
    recordType: "Live Class",
    recordId: "cls-1",
    oldValue: "—",
    newValue: "Zoom ID 842 9104 3328 (90 min)",
    createdAt: addDays(-2),
  },
  {
    id: "log-3",
    adminName: "Supriya Gaikwad",
    action: "Updated Positioning Copy",
    recordType: "Website Content",
    recordId: "home.hero",
    oldValue: "General courses",
    newValue: "Boutique Art, Law & Market Cohorts",
    createdAt: addDays(-1),
  },
];

export const INITIAL_SITE_CONTENT: SiteContent = {
  announcementBar:
    "",
  heroEyebrow:
    "School of Applied Studies",
  heroTitle:
    "The Art of Applied Learning",
  heroSubtitle:
    "Art law, art management and art business courses, taught through real practice.",
  aboutHeading:
    "Where Art, Law and Business Come Together.",
  aboutBody:
    "TAKSH – School of Applied Studies is an interdisciplinary school that connects art, law and business, turning academic knowledge into professional practice. At TAKSH, learners first study the core principles and then apply them to real artworks, legal cases and market practice.",
  contactEmail: "info@takshstudies.com",
  supportEmail: "director@takshstudies.com",
  contactPhone:
    "+91 74000 32221",
  officeAddress:
    "Mumbai",
  officeHours: "Monday – Saturday · 10:00 AM – 6:30 PM IST",
  faqs: [
    {
      question: "Who are TAKSH cohorts designed for?",
      answer:
        "Our seminars bring together law students, MBA candidates, BFA and MFA graduates, private art collectors, independent curators, and gallery professionals seeking rigorous, industry-level grounding.",
    },
    {
      question: "How large is each cohort?",
      answer:
        "Every live program is intentionally capped at 15 to 25 fellows so seminars stay conversational and every written memo or exhibition proposal receives individual faculty commentary.",
    },
    {
      question: "How do I join a live seminar or access readings?",
      answer:
        "Once enrolled, your student portal holds the reading room, case dossiers, Zoom schedule (with the Join link unlocking 10 minutes early), recordings, and assessed submissions.",
    },
    {
      question: "How are assessments evaluated?",
      answer:
        "Depending on the program, cohorts include scenario-based objective checks alongside written legal memos, valuation briefs, or curatorial essays graded directly by faculty before results are published.",
    },
    {
      question: "What if I miss a live session?",
      answer:
        "Recordings are linked to your enrolled cohort shortly after each session so you can review at your own pace.",
    },
  ],
  testimonials: [
    {
      id: "tes-1",
      name: "Sample Fellow A",
      role: "Placeholder — Replace via Admin CMS",
      courseTitle: "LLB Candidate · Art Law, Cohort III",
      quote:
        "This felt nothing like an online course. Every session read like a chambers briefing on a real provenance dispute.",
      initials: "FA",
    },
    {
      id: "tes-2",
      name: "Sample Fellow B",
      role: "Placeholder — Replace via Admin CMS",
      courseTitle: "Private Collector · Acquisitions Roundtable",
      quote:
        "Quiet, exacting, and immediately practical. It changed how I read condition reports, auction estimates, and gallery terms.",
      initials: "FB",
    },
    {
      id: "tes-3",
      name: "Sample Fellow C",
      role: "Placeholder — Replace via Admin CMS",
      courseTitle: "MFA Graduate · Curatorial Atelier",
      quote:
        "I arrived with scattered notes and left with a funded-ready exhibition proposal and sharper critical writing.",
      initials: "FC",
    },
  ],
  privacyPolicy: `Last updated: December 2026

1. Information We Collect
We collect only what is needed to administer your TAKSH fellowship: name, email address, phone number, cohort enrolments, attendance, and submitted assessments. For learners under 18, date of birth and guardian contact details are recorded for verifiable consent in accordance with India's Digital Personal Data Protection framework.

2. Confidentiality & Use
Discreet participation matters to collectors, galleries, and advisors. Your details are used solely to deliver seminars, manage reading-room access, and issue evaluations. We never sell or share attendee lists.

3. Security
Passwords are stored using strong one-way hashes, sessions use secure HTTP-only cookies, and reading-room dossiers open through short-lived links restricted to enrolled fellows.

4. Contact
For privacy or data requests, write to info@takshstudies.com.`,
  termsPolicy: `Last updated: December 2026

1. Cohort Access
Fellowships are personal and non-transferable. Seminar links, recordings, and annotated contract templates may not be redistributed outside your enrolled cohort.

2. Chatham House Etiquette
Live discussions involving active acquisitions, disputes, or collections are confidential. Recording or quoting participants externally without consent is prohibited.

3. Assessments & Results
Written evaluations and cohort standings are released only after faculty review and publication.`,
  refundPolicy: `Last updated: December 2026

1. Withdrawals Before Commencement
Requests received prior to the first live seminar receive a full refund.

2. Cohort Deferrals
Should a professional or academic conflict arise, fellows may request a one-time deferral to the next scheduled cohort of the same program at no additional fee, subject to seat availability.

3. Enquiries
Write to info@takshstudies.com with your cohort name and enrolment reference.`,
};
