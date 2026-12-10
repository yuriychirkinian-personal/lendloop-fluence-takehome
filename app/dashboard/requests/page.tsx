"use client";

import { useQuery } from "convex/react";
import { ToolVisual } from "../../../components/tool-visual";
import { api } from "../../../convex/_generated/api";

export default function MyRequestsPage() {
  const requests = useQuery(api.loans.mine, {});
  return (
    <>
      <section className="dashboard-heading"><div><span className="eyebrow muted-eyebrow">Borrowing</span><h1>My requests</h1><p>Track every tool you have asked to borrow and its current status.</p></div><div className="availability-pill"><span />{requests?.length ?? "—"} total requests</div></section>
      {requests === undefined ? <p className="notice">Loading your requests…</p> : null}
      {requests?.length === 0 ? <div className="empty-state"><span>↗</span><h2>No requests yet</h2><p>Find a useful tool in Discover and choose your borrowing dates.</p></div> : null}
      <div className="tool-grid">
        {requests?.map((request) => (
          <article className="tool-card" key={request.loanId}>
            <ToolVisual compact name={request.toolName} category="Borrow request" status={request.status} />
            <div className="tool-card-body"><span className="category-label">Borrow request</span><h2>{request.toolName}</h2><p className="tool-description">{request.startDate} through {request.endDate}</p><div className="condition-row"><span>Status</span><b className="status">{request.status}</b></div></div>
          </article>
        ))}
      </div>
    </>
  );
}
