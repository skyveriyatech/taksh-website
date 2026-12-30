"use client";

import React from "react";
import { BookOpen, CreditCard, FileCheck2, Mail } from "lucide-react";
import { DashboardShell, NavItem } from "@/components/DashboardShell";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems: NavItem[] = [
    { href: "/admin", label: "Programmes", icon: BookOpen },
    { href: "/admin/payments", label: "Students & Payments", icon: CreditCard },
    { href: "/admin/assignments", label: "Assignments", icon: FileCheck2 },
    { href: "/admin/enquiries", label: "Enquiries", icon: Mail },
  ];

  return (
    <DashboardShell portal="admin" title="Admin Console" navItems={navItems}>
      {children}
    </DashboardShell>
  );
}
