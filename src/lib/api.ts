/**
 * Typed client for the TAKSH Express/Prisma backend API (`/api/v1`).
 * Uses `credentials: "include"` so HTTP-only session cookies are sent automatically.
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const isFormData = options.body instanceof FormData;
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(options.headers || {}),
    },
  });

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await res.json()
    : null;

  if (!res.ok) {
    throw new ApiError(
      data?.error || `Request failed (${res.status})`,
      res.status
    );
  }
  return data as T;
}

export function formatPaiseINR(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

export function formatIST(iso: string | Date): string {
  return new Date(iso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// --- Shared API Types ---

export interface ApiUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: "student" | "admin";
  emailVerifiedAt: string | null;
  createdAt?: string;
}

export interface ApiLesson {
  id: string;
  title: string;
  order: number;
  text?: string | null;
  videoLink?: string | null;
  fileKey?: string | null;
  fileUrl?: string | null;
}

export interface ApiProgramme {
  id: string;
  title: string;
  slug: string;
  description: string;
  duration: string;
  startDate: string | null;
  fee: number; // paise
  status: "draft" | "published" | "archived";
  assignmentBrief?: string | null;
  assignmentDueDate?: string | null;
  lessons?: ApiLesson[];
  _count?: { lessons?: number; enrolments?: number };
}

export interface ApiPayment {
  id: string;
  amount: number; // paise
  gatewayOrderId: string;
  gatewayPaymentId?: string | null;
  status: "created" | "paid" | "failed" | "refunded";
  paidAt: string | null;
  createdAt?: string;
}

export interface ApiSubmission {
  id: string;
  enrolmentId?: string;
  note: string | null;
  status: "submitted" | "returned" | "approved";
  adminComment: string | null;
  reviewedAt: string | null;
  createdAt: string;
  fileUrl: string;
  enrolment?: {
    id: string;
    user: { id: string; name: string; email: string };
    programme: { id: string; title: string; slug: string };
  };
}

export interface ApiCertificate {
  id?: string;
  certificateNumber: string;
  issuedAt: string;
  downloadUrl?: string;
}

export interface ApiEnrolment {
  id: string;
  status: "pending_payment" | "active" | "completed";
  createdAt: string;
  unlocked?: boolean;
  programme: ApiProgramme;
  user?: { id: string; name: string; email: string; phone: string | null };
  lessons?: ApiLesson[];
  payments: ApiPayment[];
  submissions?: ApiSubmission[];
  certificate: ApiCertificate | null;
}

export interface ApiEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  programmeId: string | null;
  programme?: { id: string; title: string; slug: string } | null;
  message: string;
  status: "new" | "answered";
  createdAt: string;
}

// --- API Methods ---

export const takshApi = {
  // Public
  listProgrammes: () => request<{ programmes: ApiProgramme[] }>("/programmes"),
  getProgramme: (slug: string) =>
    request<{ programme: ApiProgramme }>(`/programmes/${encodeURIComponent(slug)}`),
  submitEnquiry: (payload: {
    name: string;
    email: string;
    phone?: string;
    programmeId?: string;
    message: string;
  }) => request<{ enquiry: ApiEnquiry }>("/enquiries", { method: "POST", body: JSON.stringify(payload) }),

  // Auth & profile
  register: (payload: { name: string; email: string; phone?: string; password: string }) =>
    request<{ user: ApiUser; message: string }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  verifyEmail: (token: string) =>
    request<{ message: string }>("/auth/verify-email", {
      method: "POST",
      body: JSON.stringify({ token }),
    }),
  login: (payload: { email: string; password: string }) =>
    request<{ user: ApiUser }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  logout: () => request<{ message: string }>("/auth/logout", { method: "POST" }),
  forgotPassword: (email: string) =>
    request<{ message: string }>("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
  resetPassword: (payload: { token: string; password: string }) =>
    request<{ message: string }>("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  me: () => request<{ user: ApiUser }>("/me"),
  updateMe: (payload: { name?: string; phone?: string | null }) =>
    request<{ user: ApiUser }>("/me", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  // Student
  createEnrolment: (programmeId: string) =>
    request<{
      enrolment: ApiEnrolment;
      payment: ApiPayment;
      order: { orderId: string; amount: number; currency: string; keyId: string; mode: string };
    }>("/enrolments", {
      method: "POST",
      body: JSON.stringify({ programmeId }),
    }),
  myEnrolments: () => request<{ enrolments: ApiEnrolment[] }>("/my/enrolments"),
  myEnrolment: (id: string) =>
    request<{ enrolment: ApiEnrolment }>(`/my/enrolments/${encodeURIComponent(id)}`),
  submitAssignment: (enrolmentId: string, formData: FormData) =>
    request<{ submission: ApiSubmission }>(
      `/my/enrolments/${encodeURIComponent(enrolmentId)}/submissions`,
      { method: "POST", body: formData }
    ),
  getCertificate: (enrolmentId: string) =>
    request<{ certificate: ApiCertificate }>(
      `/my/enrolments/${encodeURIComponent(enrolmentId)}/certificate`
    ),

  // Admin
  adminListProgrammes: () =>
    request<{ programmes: ApiProgramme[] }>("/admin/programmes"),
  adminCreateProgramme: (payload: {
    title: string;
    slug: string;
    description: string;
    duration: string;
    startDate?: string | null;
    fee: number; // paise
    status?: "draft" | "published" | "archived";
    assignmentBrief?: string | null;
    assignmentDueDate?: string | null;
  }) =>
    request<{ programme: ApiProgramme }>("/admin/programmes", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  adminUpdateProgramme: (
    id: string,
    payload: Partial<{
      title: string;
      slug: string;
      description: string;
      duration: string;
      startDate: string | null;
      fee: number;
      status: "draft" | "published" | "archived";
      assignmentBrief: string | null;
      assignmentDueDate: string | null;
    }>
  ) =>
    request<{ programme: ApiProgramme }>(
      `/admin/programmes/${encodeURIComponent(id)}`,
      { method: "PATCH", body: JSON.stringify(payload) }
    ),
  adminUploadLessonFile: (formData: FormData) =>
    request<{ fileKey: string; fileName: string; fileUrl: string }>(
      "/admin/lessons/upload",
      { method: "POST", body: formData }
    ),
  adminAddLesson: (
    programmeId: string,
    payload: { title: string; order: number; text?: string | null; videoLink?: string | null; fileKey?: string | null }
  ) =>
    request<{ lesson: ApiLesson }>(
      `/admin/programmes/${encodeURIComponent(programmeId)}/lessons`,
      { method: "POST", body: JSON.stringify(payload) }
    ),
  adminUpdateLesson: (
    lessonId: string,
    payload: Partial<{ title: string; order: number; text: string | null; videoLink: string | null; fileKey: string | null }>
  ) =>
    request<{ lesson: ApiLesson }>(
      `/admin/lessons/${encodeURIComponent(lessonId)}`,
      { method: "PATCH", body: JSON.stringify(payload) }
    ),
  adminDeleteLesson: (lessonId: string) =>
    request<{ deleted: boolean }>(
      `/admin/lessons/${encodeURIComponent(lessonId)}`,
      { method: "DELETE" }
    ),
  adminListEnrolments: () =>
    request<{ enrolments: ApiEnrolment[] }>("/admin/enrolments"),
  adminListSubmissions: () =>
    request<{ submissions: ApiSubmission[] }>("/admin/submissions"),
  adminReviewSubmission: (
    id: string,
    payload: { status: "approved" | "returned"; adminComment?: string }
  ) =>
    request<{ submission: ApiSubmission; certificate?: ApiCertificate }>(
      `/admin/submissions/${encodeURIComponent(id)}`,
      { method: "PATCH", body: JSON.stringify(payload) }
    ),
  adminListEnquiries: () =>
    request<{ enquiries: ApiEnquiry[] }>("/admin/enquiries"),
  adminUpdateEnquiry: (id: string, status: "new" | "answered") =>
    request<{ enquiry: ApiEnquiry }>(`/admin/enquiries/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};
