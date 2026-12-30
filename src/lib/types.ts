export type UserRole = "visitor" | "student" | "admin";

export type UserStatus = "active" | "blocked" | "pending_verification";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "student" | "admin";
  status: UserStatus;
  emailVerifiedAt: string | null;
  createdAt: string;
  avatarInitials: string;
  dateOfBirth?: string;
  city?: string;
  guardianName?: string;
  guardianContact?: string;
  guardianConsentGiven?: boolean;
  notificationPrefs: {
    classReminders: boolean;
    testReminders: boolean;
    resultAlerts: boolean;
    generalNotices: boolean;
    emailEnabled: boolean;
  };
}

export type CourseStatus = "published" | "draft" | "archived";
export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";
export type CourseMode = "Live" | "Recorded" | "Hybrid";

export interface SyllabusModule {
  id: string;
  title: string;
  weeks: string;
  topics: string[];
}

export interface StudyMaterial {
  id: string;
  courseId: string;
  title: string;
  type: "PDF" | "Notes" | "Worksheet" | "Slides";
  size: string;
  uploadedAt: string;
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  level: CourseLevel;
  mode: CourseMode;
  description: string;
  teacher: string;
  teacherRole: string;
  duration: string;
  fee: number;
  featured: boolean;
  status: CourseStatus;
  accentColor: string;
  image?: string;
  studentsCount: number;
  highlights: string[];
  syllabus: SyllabusModule[];
  careerOpportunities?: { title: string; description: string }[];
  faqs: CourseFaq[];
  createdAt: string;
}

export interface Batch {
  id: string;
  courseId: string;
  name: string;
  startDate: string; // ISO date
  endDate: string;
  scheduleText: string;
  capacity: number;
  enrolledCount: number;
  status: "upcoming" | "active" | "completed";
}

export type EnrolmentStatus = "pending" | "approved" | "rejected" | "removed";

export interface Enrolment {
  id: string;
  userId: string;
  batchId: string;
  courseId: string;
  status: EnrolmentStatus;
  enrolledAt: string;
  studentName: string;
  studentEmail: string;
}

export type LiveClassStatus = "scheduled" | "live" | "completed" | "cancelled";

export interface LiveClass {
  id: string;
  courseId: string;
  batchId: string;
  title: string;
  topic: string;
  startsAt: string; // ISO datetime UTC
  durationMin: number;
  zoomMeetingId: string;
  status: LiveClassStatus;
  recordingUrl?: string;
  recordingDuration?: string;
  instructor: string;
  attendanceCount: number;
  totalEnrolled: number;
}

export interface AttendanceRecord {
  id: string;
  classId: string;
  userId: string;
  studentName: string;
  joinedAt: string;
  leftAt: string;
  minutesPresent: number;
  status: "present" | "partial" | "absent";
}

export type QuestionType =
  | "single_choice"
  | "multiple_choice"
  | "true_false"
  | "numeric"
  | "written";

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  courseId: string;
  type: QuestionType;
  text: string;
  subject: string;
  difficulty: Difficulty;
  marks: number;
  negativeMarks: number;
  options?: QuestionOption[];
  modelAnswer?: string;
  numericAnswer?: string;
  usedInSubmittedTest: boolean;
  createdAt: string;
}

export type TestStatus = "draft" | "scheduled" | "live" | "completed" | "archived";

export interface TestItem {
  id: string;
  title: string;
  courseId: string;
  batchId: string;
  description: string;
  startsAt: string;
  endsAt: string;
  durationMin: number;
  totalMarks: number;
  passingMarks: number;
  negativeMarkingEnabled: boolean;
  status: TestStatus;
  resultsPublishedAt: string | null;
  questionIds: string[];
  instructions: string[];
}

export interface AttemptAnswer {
  questionId: string;
  answer: string | string[]; // option id, array of option ids, numeric string, or written text
  marksAwarded?: number;
  remark?: string;
}

export interface TestAttempt {
  id: string;
  testId: string;
  userId: string;
  studentName: string;
  startedAt: string;
  submittedAt: string | null;
  score: number | null;
  totalMarks: number;
  rank?: number;
  totalParticipants?: number;
  status: "in_progress" | "submitted" | "evaluated";
  answers: AttemptAnswer[];
  teacherRemark?: string;
}

export type NotificationType =
  | "class_scheduled"
  | "class_reminder"
  | "test_scheduled"
  | "test_reminder"
  | "result_published"
  | "material_added"
  | "general";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  audience: "all" | "course" | "batch" | "student";
  audienceLabel: string;
  sendAt: string;
  emailSent: boolean;
  read: boolean;
  senderName: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  courseInterest: string;
  message: string;
  createdAt: string;
  status: "new" | "contacted" | "closed";
}

export interface AuditLog {
  id: string;
  adminName: string;
  action: string;
  recordType: "Course" | "Batch" | "Enrolment" | "Live Class" | "Question" | "Test" | "Result" | "Student" | "Notification" | "Website Content";
  recordId: string;
  oldValue: string;
  newValue: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  courseTitle: string;
  quote: string;
  initials: string;
}

export interface SiteContent {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  announcementBar: string;
  aboutHeading: string;
  aboutBody: string;
  contactEmail: string;
  supportEmail: string;
  contactPhone: string;
  officeAddress: string;
  officeHours: string;
  faqs: CourseFaq[];
  testimonials: Testimonial[];
  privacyPolicy: string;
  termsPolicy: string;
  refundPolicy: string;
}
