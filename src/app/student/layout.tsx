"use client";

import React from "react";
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  PlaySquare,
  ClipboardCheck,
  Award,
  Bell,
  User,
} from "lucide-react";
import { DashboardShell, NavItem } from "@/components/DashboardShell";
import { useTaksh } from "@/lib/store";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { notifications } = useTaksh();
  const unread = notifications.filter((n) => !n.read).length;

  const navItems: NavItem[] = [
    { href: "/student", label: "Dashboard Home", icon: LayoutDashboard },
    { href: "/student/courses", label: "My Courses", icon: BookOpen },
    { href: "/student/schedule", label: "Class Schedule", icon: Calendar },
    { href: "/student/recordings", label: "Recordings", icon: PlaySquare },
    { href: "/student/tests", label: "Tests", icon: ClipboardCheck },
    { href: "/student/results", label: "Results", icon: Award },
    { href: "/student/notifications", label: "Notifications", icon: Bell, badge: unread },
    { href: "/student/profile", label: "Profile", icon: User },
  ];

  return (
    <DashboardShell portal="student" title="Student Dashboard" navItems={navItems}>
      {children}
    </DashboardShell>
  );
}
