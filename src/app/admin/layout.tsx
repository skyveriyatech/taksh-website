"use client";

import React from "react";
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  Video,
  HelpCircle,
  ClipboardList,
  Award,
  Users,
  Bell,
  Globe,
} from "lucide-react";
import { DashboardShell, NavItem } from "@/components/DashboardShell";
import { useTaksh } from "@/lib/store";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { enrolments, enquiries } = useTaksh();
  const pendingEnrolments = enrolments.filter((e) => e.status === "pending").length;
  const newEnquiries = enquiries.filter((e) => e.status === "new").length;

  const navItems: NavItem[] = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard, badge: newEnquiries },
    { href: "/admin/courses", label: "Courses", icon: BookOpen },
    { href: "/admin/batches", label: "Batches & Enrolment", icon: Layers, badge: pendingEnrolments },
    { href: "/admin/classes", label: "Live Classes", icon: Video },
    { href: "/admin/questions", label: "Question Bank", icon: HelpCircle },
    { href: "/admin/tests", label: "Tests", icon: ClipboardList },
    { href: "/admin/results", label: "Results", icon: Award },
    { href: "/admin/students", label: "Students", icon: Users },
    { href: "/admin/notifications", label: "Notifications", icon: Bell },
    { href: "/admin/content", label: "Website Content", icon: Globe },
  ];

  return (
    <DashboardShell portal="admin" title="Admin Dashboard" navItems={navItems}>
      {children}
    </DashboardShell>
  );
}
