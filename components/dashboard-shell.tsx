"use client";

import { UserButton } from "@clerk/nextjs";
import { AuthLoading, Authenticated, Unauthenticated, useMutation, useQuery } from "convex/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { api } from "../convex/_generated/api";
import { Brand } from "./brand";

const navigation = [
  { href: "/dashboard", label: "Discover", icon: "⌕" },
  { href: "/dashboard/listings", label: "My tools", icon: "▦" },
  { href: "/dashboard/requests", label: "Requests", icon: "↗" },
  { href: "/dashboard/incoming", label: "Incoming", icon: "↙" },
  { href: "/dashboard/notifications", label: "Activity", icon: "◌" },
] as const;

function InitializedShell({ children }: { children: ReactNode }) {
  const ensureCurrent = useMutation(api.profiles.ensureCurrent);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;
    void ensureCurrent({})
      .then(() => {
        if (active) setState("ready");
      })
      .catch(() => {
        if (active) setState("error");
      });
    return () => {
      active = false;
    };
  }, [ensureCurrent]);

  if (state === "loading") {
    return <div className="full-page-state"><div className="loading-mark">↻</div><h1>Preparing your neighborhood…</h1><p>Setting up your LendLoop profile.</p></div>;
  }
  if (state === "error") {
    return <div className="full-page-state"><div className="loading-mark error-mark">!</div><h1>We could not finish setup</h1><p>Check the Clerk and Convex connection, then refresh the page.</p></div>;
  }
  return <DashboardNavigation>{children}</DashboardNavigation>;
}

function DashboardNavigation({ children }: { children: ReactNode }) {
  const profile = useQuery(api.profiles.current, {});
  const pathname = usePathname();

  return (
    <div className="dashboard-frame">
      <header className="app-header">
        <Brand href="/dashboard" />
        <nav className="dashboard-nav" aria-label="Dashboard">
          {navigation.map((item) => {
            const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
            return <Link className={active ? "active" : ""} href={item.href} key={item.href}><span aria-hidden="true">{item.icon}</span>{item.label}</Link>;
          })}
          {profile?.role === "admin" ? <Link className={pathname.startsWith("/dashboard/admin") ? "active" : ""} href="/dashboard/admin"><span aria-hidden="true">◇</span>Admin</Link> : null}
        </nav>
        <div className="user-area"><span className="user-copy"><b>My account</b><small>{profile?.trustedLender ? "Trusted lender" : "Community member"}</small></span><UserButton /></div>
      </header>
      <main className="page-shell dashboard-main">{children}</main>
    </div>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <>
      <AuthLoading><div className="full-page-state"><div className="loading-mark">↻</div><h1>Checking your account…</h1></div></AuthLoading>
      <Unauthenticated>
        <main className="auth-gate">
          <Brand />
          <div className="auth-gate-card">
            <span className="auth-gate-icon">🔐</span>
            <h1>Welcome back</h1>
            <p>Sign in to borrow, list your tools, and manage requests.</p>
            <Link className="button-link button-large" href="/sign-in">Sign in to LendLoop</Link>
          </div>
        </main>
      </Unauthenticated>
      <Authenticated><InitializedShell>{children}</InitializedShell></Authenticated>
    </>
  );
}
