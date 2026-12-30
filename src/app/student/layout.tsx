"use client";

import React from "react";
import { BookOpen, FileText, Award } from "lucide-react";
import { DashboardShell, NavItem } from "@/components/DashboardShell";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems: NavItem[] = [
    { href: "/student", label: "My Programme", icon: BookOpen },
    { href: "/student/assignments", label: "Assignment", icon: FileText },
    { href: "/student/profile", label: "Certificate & Profile", icon: Award },
  ];

  return (
    <DashboardShell portal="student" title="Student Portal" navItems={navItems}>
      {children}
    </DashboardShell>
  );
}
