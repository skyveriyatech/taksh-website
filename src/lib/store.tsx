"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  INITIAL_ATTEMPTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_BATCHES,
  INITIAL_CLASSES,
  INITIAL_COURSES,
  INITIAL_ENQUIRIES,
  INITIAL_ENROLMENTS,
  INITIAL_MATERIALS,
  INITIAL_NOTIFICATIONS,
  INITIAL_QUESTIONS,
  INITIAL_SITE_CONTENT,
  INITIAL_TESTS,
  INITIAL_USERS,
} from "./mock-data";
import {
  AppNotification,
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
  UserRole,
} from "./types";

interface TakshStoreState {
  role: UserRole;
  currentUser: User | null;
  users: User[];
  courses: Course[];
  batches: Batch[];
  enrolments: Enrolment[];
  materials: StudyMaterial[];
  classes: LiveClass[];
  questions: Question[];
  tests: TestItem[];
  attempts: TestAttempt[];
  notifications: AppNotification[];
  enquiries: Enquiry[];
  auditLogs: AuditLog[];
  siteContent: SiteContent;
}

interface TakshStoreContextValue extends TakshStoreState {
  hydrated: boolean;
  setDemoRole: (role: UserRole) => void;
  registerStudent: (data: {
    name: string;
    email: string;
    phone: string;
    dateOfBirth?: string;
    guardianName?: string;
    guardianContact?: string;
    guardianConsentGiven?: boolean;
  }) => User;
  updateProfile: (updates: Partial<User>) => void;
  addEnquiry: (data: Omit<Enquiry, "id" | "createdAt" | "status">) => void;
  updateEnquiryStatus: (id: string, status: Enquiry["status"]) => void;
  requestEnrolment: (courseId: string, batchId: string) => { ok: boolean; message: string };
  updateEnrolmentStatus: (id: string, status: Enrolment["status"]) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  sendNotification: (data: Omit<AppNotification, "id" | "read" | "senderName">) => void;
  addCourse: (course: Omit<Course, "id" | "createdAt" | "studentsCount">) => void;
  updateCourse: (id: string, updates: Partial<Course>) => void;
  addBatch: (batch: Omit<Batch, "id" | "enrolledCount">) => void;
  scheduleClass: (cls: Omit<LiveClass, "id" | "zoomMeetingId" | "attendanceCount" | "totalEnrolled" | "status">) => void;
  updateClassStatus: (id: string, status: LiveClass["status"]) => void;
  addQuestion: (q: Omit<Question, "id" | "createdAt" | "usedInSubmittedTest">) => void;
  duplicateQuestion: (id: string) => void;
  addTest: (t: Omit<TestItem, "id" | "resultsPublishedAt">) => void;
  publishTest: (id: string) => void;
  submitAttempt: (attempt: Omit<TestAttempt, "id">) => TestAttempt;
  gradeAttempt: (attemptId: string, questionId: string, marksAwarded: number, remark?: string) => void;
  publishResults: (testId: string) => void;
  toggleStudentBlock: (userId: string) => void;
  updateSiteContent: (updates: Partial<SiteContent>) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = "taksh_platform_state_v7";

const DEFAULT_STATE: TakshStoreState = {
  role: "visitor",
  currentUser: null,
  users: INITIAL_USERS,
  courses: INITIAL_COURSES,
  batches: INITIAL_BATCHES,
  enrolments: INITIAL_ENROLMENTS,
  materials: INITIAL_MATERIALS,
  classes: INITIAL_CLASSES,
  questions: INITIAL_QUESTIONS,
  tests: INITIAL_TESTS,
  attempts: INITIAL_ATTEMPTS,
  notifications: INITIAL_NOTIFICATIONS,
  enquiries: INITIAL_ENQUIRIES,
  auditLogs: INITIAL_AUDIT_LOGS,
  siteContent: INITIAL_SITE_CONTENT,
};

const TakshStoreContext = createContext<TakshStoreContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function TakshProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<TakshStoreState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<TakshStoreState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          siteContent: { ...prev.siteContent, ...(parsed.siteContent || {}) },
        }));
      }
    } catch {
      // ignore corrupted localStorage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state, hydrated]);

  const appendAudit = (
    prev: TakshStoreState,
    action: string,
    recordType: AuditLog["recordType"],
    recordId: string,
    oldValue: string,
    newValue: string
  ): AuditLog[] => [
    {
      id: makeId("log"),
      adminName: prev.currentUser?.name || "Supriya Gaikwad",
      action,
      recordType,
      recordId,
      oldValue,
      newValue,
      createdAt: new Date().toISOString(),
    },
    ...prev.auditLogs,
  ];

  const setDemoRole = useCallback((role: UserRole) => {
    setState((prev) => {
      if (role === "visitor") {
        if (prev.role === "visitor" && prev.currentUser === null) return prev;
        return { ...prev, role, currentUser: null };
      }
      if (role === "admin") {
        const admin = prev.users.find((u) => u.role === "admin") || INITIAL_USERS[0];
        if (prev.role === "admin" && prev.currentUser?.id === admin.id) return prev;
        return { ...prev, role, currentUser: admin };
      }
      const student =
        prev.users.find((u) => u.id === "usr-student-1") ||
        prev.users.find((u) => u.role === "student") ||
        INITIAL_USERS[1];
      if (prev.role === "student" && prev.currentUser?.id === student.id) return prev;
      return { ...prev, role, currentUser: student };
    });
  }, []);

  const registerStudent: TakshStoreContextValue["registerStudent"] = (data) => {
    const initials = data.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || "")
      .join("") || "ST";
    const newUser: User = {
      id: makeId("usr"),
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone.trim(),
      role: "student",
      status: "active",
      emailVerifiedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      avatarInitials: initials,
      dateOfBirth: data.dateOfBirth,
      guardianName: data.guardianName,
      guardianContact: data.guardianContact,
      guardianConsentGiven: data.guardianConsentGiven,
      notificationPrefs: {
        classReminders: true,
        testReminders: true,
        resultAlerts: true,
        generalNotices: true,
        emailEnabled: true,
      },
    };
    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      currentUser: newUser,
      role: "student",
    }));
    return newUser;
  };

  const updateProfile = (updates: Partial<User>) => {
    setState((prev) => {
      if (!prev.currentUser) return prev;
      const updated = { ...prev.currentUser, ...updates };
      return {
        ...prev,
        currentUser: updated,
        users: prev.users.map((u) => (u.id === updated.id ? updated : u)),
      };
    });
  };

  const addEnquiry: TakshStoreContextValue["addEnquiry"] = (data) => {
    setState((prev) => ({
      ...prev,
      enquiries: [
        {
          ...data,
          id: makeId("enq"),
          createdAt: new Date().toISOString(),
          status: "new",
        },
        ...prev.enquiries,
      ],
    }));
  };

  const updateEnquiryStatus = (id: string, status: Enquiry["status"]) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
  };

  const requestEnrolment = (courseId: string, batchId: string) => {
    const user = state.currentUser || state.users.find((u) => u.id === "usr-student-1")!;
    const existing = state.enrolments.find(
      (e) => e.userId === user.id && e.batchId === batchId && e.status !== "rejected" && e.status !== "removed"
    );
    if (existing) {
      return {
        ok: false,
        message:
          existing.status === "approved"
            ? "You are already enrolled in this batch."
            : "Your enrolment request for this batch is already pending approval.",
      };
    }
    setState((prev) => ({
      ...prev,
      enrolments: [
        {
          id: makeId("enr"),
          userId: user.id,
          batchId,
          courseId,
          status: "pending",
          enrolledAt: new Date().toISOString(),
          studentName: user.name,
          studentEmail: user.email,
        },
        ...prev.enrolments,
      ],
    }));
    return { ok: true, message: "Enrolment request sent! Once approved by admin, it will appear in your dashboard." };
  };

  const updateEnrolmentStatus = (id: string, status: Enrolment["status"]) => {
    setState((prev) => {
      const target = prev.enrolments.find((e) => e.id === id);
      if (!target) return prev;
      const oldStatus = target.status;
      return {
        ...prev,
        enrolments: prev.enrolments.map((e) => (e.id === id ? { ...e, status } : e)),
        batches: prev.batches.map((b) => {
          if (b.id !== target.batchId) return b;
          if (oldStatus !== "approved" && status === "approved") {
            return { ...b, enrolledCount: Math.min(b.capacity, b.enrolledCount + 1) };
          }
          if (oldStatus === "approved" && status !== "approved") {
            return { ...b, enrolledCount: Math.max(0, b.enrolledCount - 1) };
          }
          return b;
        }),
        auditLogs: appendAudit(
          prev,
          `Enrolment ${status}`,
          "Enrolment",
          id,
          `status: ${oldStatus}`,
          `status: ${status}`
        ),
      };
    });
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const sendNotification: TakshStoreContextValue["sendNotification"] = (data) => {
    setState((prev) => {
      const notif: AppNotification = {
        ...data,
        id: makeId("not"),
        read: false,
        senderName: prev.currentUser?.name || "Supriya Gaikwad",
      };
      return {
        ...prev,
        notifications: [notif, ...prev.notifications],
        auditLogs: appendAudit(
          prev,
          "Sent Notification",
          "Notification",
          notif.id,
          "—",
          `${notif.title} (${notif.audienceLabel})`
        ),
      };
    });
  };

  const addCourse: TakshStoreContextValue["addCourse"] = (course) => {
    setState((prev) => {
      const created: Course = {
        ...course,
        id: makeId("crs"),
        createdAt: new Date().toISOString(),
        studentsCount: 0,
      };
      return {
        ...prev,
        courses: [created, ...prev.courses],
        auditLogs: appendAudit(prev, "Created Course", "Course", created.id, "—", created.title),
      };
    });
  };

  const updateCourse = (id: string, updates: Partial<Course>) => {
    setState((prev) => {
      const existing = prev.courses.find((c) => c.id === id);
      if (!existing) return prev;
      return {
        ...prev,
        courses: prev.courses.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        auditLogs: appendAudit(
          prev,
          "Updated Course",
          "Course",
          id,
          `${existing.title} (${existing.status})`,
          `${updates.title ?? existing.title} (${updates.status ?? existing.status})`
        ),
      };
    });
  };

  const addBatch: TakshStoreContextValue["addBatch"] = (batch) => {
    setState((prev) => {
      const created: Batch = { ...batch, id: makeId("bat"), enrolledCount: 0 };
      return {
        ...prev,
        batches: [created, ...prev.batches],
        auditLogs: appendAudit(prev, "Created Batch", "Batch", created.id, "—", created.name),
      };
    });
  };

  const scheduleClass: TakshStoreContextValue["scheduleClass"] = (cls) => {
    setState((prev) => {
      const zoomId = `${Math.floor(800 + Math.random() * 199)} ${Math.floor(1000 + Math.random() * 8999)} ${Math.floor(1000 + Math.random() * 8999)}`;
      const batch = prev.batches.find((b) => b.id === cls.batchId);
      const created: LiveClass = {
        ...cls,
        id: makeId("cls"),
        zoomMeetingId: zoomId,
        status: "scheduled",
        attendanceCount: 0,
        totalEnrolled: batch?.enrolledCount || 0,
      };
      const notif: AppNotification = {
        id: makeId("not"),
        type: "class_scheduled",
        title: `New Live Class: ${created.title}`,
        body: `Scheduled for ${batch?.name || "your batch"}. Zoom Meeting ID ${zoomId}.`,
        audience: "batch",
        audienceLabel: batch?.name || "Batch",
        sendAt: new Date().toISOString(),
        emailSent: true,
        read: false,
        senderName: prev.currentUser?.name || "Supriya Gaikwad",
      };
      return {
        ...prev,
        classes: [created, ...prev.classes],
        notifications: [notif, ...prev.notifications],
        auditLogs: appendAudit(prev, "Scheduled Zoom Class", "Live Class", created.id, "—", `${created.title} (${zoomId})`),
      };
    });
  };

  const updateClassStatus = (id: string, status: LiveClass["status"]) => {
    setState((prev) => {
      const existing = prev.classes.find((c) => c.id === id);
      if (!existing) return prev;
      return {
        ...prev,
        classes: prev.classes.map((c) => (c.id === id ? { ...c, status } : c)),
        auditLogs: appendAudit(
          prev,
          `Class Marked ${status}`,
          "Live Class",
          id,
          `status: ${existing.status}`,
          `status: ${status}`
        ),
      };
    });
  };

  const addQuestion: TakshStoreContextValue["addQuestion"] = (q) => {
    setState((prev) => {
      const created: Question = {
        ...q,
        id: makeId("q"),
        createdAt: new Date().toISOString(),
        usedInSubmittedTest: false,
      };
      return {
        ...prev,
        questions: [created, ...prev.questions],
        auditLogs: appendAudit(prev, "Added Question", "Question", created.id, "—", `${created.subject} · ${created.type}`),
      };
    });
  };

  const duplicateQuestion = (id: string) => {
    setState((prev) => {
      const existing = prev.questions.find((q) => q.id === id);
      if (!existing) return prev;
      const copy: Question = {
        ...existing,
        id: makeId("q"),
        text: `${existing.text} (Copy)`,
        usedInSubmittedTest: false,
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        questions: [copy, ...prev.questions],
        auditLogs: appendAudit(prev, "Copied Question", "Question", copy.id, `from ${id}`, "Editable copy created"),
      };
    });
  };

  const addTest: TakshStoreContextValue["addTest"] = (t) => {
    setState((prev) => {
      const created: TestItem = {
        ...t,
        id: makeId("tst"),
        resultsPublishedAt: null,
      };
      return {
        ...prev,
        tests: [created, ...prev.tests],
        auditLogs: appendAudit(prev, "Created Test", "Test", created.id, "—", `${created.title} (${created.totalMarks} marks)`),
      };
    });
  };

  const publishTest = (id: string) => {
    setState((prev) => {
      const existing = prev.tests.find((t) => t.id === id);
      if (!existing) return prev;
      const batch = prev.batches.find((b) => b.id === existing.batchId);
      const notif: AppNotification = {
        id: makeId("not"),
        type: "test_scheduled",
        title: `Test Published: ${existing.title}`,
        body: `Duration ${existing.durationMin} min · ${existing.totalMarks} marks. Questions stay hidden until start time.`,
        audience: "batch",
        audienceLabel: batch?.name || "Batch",
        sendAt: new Date().toISOString(),
        emailSent: true,
        read: false,
        senderName: prev.currentUser?.name || "Supriya Gaikwad",
      };
      return {
        ...prev,
        tests: prev.tests.map((t) => (t.id === id ? { ...t, status: "scheduled" } : t)),
        notifications: [notif, ...prev.notifications],
        auditLogs: appendAudit(prev, "Published Test", "Test", id, `status: ${existing.status}`, "status: scheduled"),
      };
    });
  };

  const submitAttempt: TakshStoreContextValue["submitAttempt"] = (attempt) => {
    const created: TestAttempt = { ...attempt, id: makeId("atm") };
    setState((prev) => ({
      ...prev,
      attempts: [created, ...prev.attempts.filter((a) => !(a.testId === created.testId && a.userId === created.userId))],
    }));
    return created;
  };

  const gradeAttempt = (attemptId: string, questionId: string, marksAwarded: number, remark?: string) => {
    setState((prev) => {
      const updatedAttempts = prev.attempts.map((a) => {
        if (a.id !== attemptId) return a;
        const answers = a.answers.map((ans) =>
          ans.questionId === questionId ? { ...ans, marksAwarded, remark: remark ?? ans.remark } : ans
        );
        const score = answers.reduce((sum, item) => sum + (item.marksAwarded ?? 0), 0);
        return { ...a, answers, score: Math.max(0, Math.round(score * 100) / 100), status: "evaluated" as const };
      });
      return {
        ...prev,
        attempts: updatedAttempts,
        auditLogs: appendAudit(prev, "Graded Written Answer", "Result", attemptId, `question ${questionId}`, `marks: ${marksAwarded}`),
      };
    });
  };

  const publishResults = (testId: string) => {
    setState((prev) => {
      const test = prev.tests.find((t) => t.id === testId);
      if (!test) return prev;
      const publishedAt = new Date().toISOString();
      const notif: AppNotification = {
        id: makeId("not"),
        type: "result_published",
        title: `Results Published: ${test.title}`,
        body: "Scores, ranks, correct answers, and faculty remarks are now visible in your Results screen.",
        audience: "batch",
        audienceLabel: prev.batches.find((b) => b.id === test.batchId)?.name || "Batch",
        sendAt: publishedAt,
        emailSent: true,
        read: false,
        senderName: prev.currentUser?.name || "Supriya Gaikwad",
      };
      return {
        ...prev,
        tests: prev.tests.map((t) => (t.id === testId ? { ...t, resultsPublishedAt: publishedAt, status: "completed" } : t)),
        notifications: [notif, ...prev.notifications],
        auditLogs: appendAudit(prev, "Published Results", "Result", testId, "unpublished", "published to batch"),
      };
    });
  };

  const toggleStudentBlock = (userId: string) => {
    setState((prev) => {
      const target = prev.users.find((u) => u.id === userId);
      if (!target) return prev;
      const nextStatus = target.status === "blocked" ? "active" : "blocked";
      return {
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u)),
        auditLogs: appendAudit(prev, `${nextStatus === "blocked" ? "Blocked" : "Unblocked"} Student`, "Student", userId, `status: ${target.status}`, `status: ${nextStatus}`),
      };
    });
  };

  const updateSiteContent = (updates: Partial<SiteContent>) => {
    setState((prev) => ({
      ...prev,
      siteContent: { ...prev.siteContent, ...updates },
      auditLogs: appendAudit(
        prev,
        "Updated Website Content",
        "Website Content",
        "site_content",
        "previous copy",
        Object.keys(updates).join(", ")
      ),
    }));
  };

  const resetDemoData = () => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <TakshStoreContext.Provider
      value={{
        ...state,
        hydrated,
        setDemoRole,
        registerStudent,
        updateProfile,
        addEnquiry,
        updateEnquiryStatus,
        requestEnrolment,
        updateEnrolmentStatus,
        markNotificationRead,
        markAllNotificationsRead,
        sendNotification,
        addCourse,
        updateCourse,
        addBatch,
        scheduleClass,
        updateClassStatus,
        addQuestion,
        duplicateQuestion,
        addTest,
        publishTest,
        submitAttempt,
        gradeAttempt,
        publishResults,
        toggleStudentBlock,
        updateSiteContent,
        resetDemoData,
      }}
    >
      {children}
    </TakshStoreContext.Provider>
  );
}

export function useTaksh() {
  const ctx = useContext(TakshStoreContext);
  if (!ctx) throw new Error("useTaksh must be used within TakshProvider");
  return ctx;
}
