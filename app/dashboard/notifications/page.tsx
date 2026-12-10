"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";

const labels = {
  borrow_created: "Borrow request created",
  borrow_approved: "Borrow request approved",
  borrow_declined: "Borrow request declined",
  borrow_returned: "Tool returned",
  overdue_reminder: "Overdue reminder",
} as const;

const icons = { borrow_created: "↗", borrow_approved: "✓", borrow_declined: "×", borrow_returned: "↺", overdue_reminder: "!" } as const;

export default function NotificationsPage() {
  const notifications = useQuery(api.notifications.mine, {});
  return (
    <>
      <section className="dashboard-heading"><div><span className="eyebrow muted-eyebrow">What&apos;s happening</span><h1>Activity</h1><p>Updates about requests, approvals, returns, and reminders appear here.</p></div><div className="availability-pill"><span />{notifications?.length ?? "—"} updates</div></section>
      {notifications === undefined ? <p className="notice">Loading activity…</p> : null}
      {notifications?.length === 0 ? <div className="empty-state"><span>◌</span><h2>All quiet for now</h2><p>Your latest LendLoop activity will collect here.</p></div> : null}
      <div className="activity-list">
        {notifications?.map((notification) => (
          <article className="activity-item" key={notification.notificationId}>
            <span className="activity-icon">{icons[notification.kind]}</span>
            <div><h2>{labels[notification.kind]}</h2><p>{notification.toolName}</p></div>
            <time>{new Date(notification.createdAt).toLocaleString()}</time>
          </article>
        ))}
      </div>
    </>
  );
}
