"use client";

import { useMutation, useQuery } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import { useState } from "react";
import { ToolVisual } from "../../../components/tool-visual";
import { api } from "../../../convex/_generated/api";

type Incoming = FunctionReturnType<typeof api.loans.incoming>[number];

function IncomingRequest({ request }: { request: Incoming }) {
  const approve = useMutation(api.loans.approve);
  const decline = useMutation(api.loans.decline);
  const markReturned = useMutation(api.loans.markReturned);
  const [message, setMessage] = useState("");

  async function act(action: "approve" | "decline" | "return") {
    setMessage("");
    try {
      if (action === "approve") await approve({ loanId: request.loanId });
      if (action === "decline") await decline({ loanId: request.loanId });
      if (action === "return") await markReturned({ loanId: request.loanId });
      setMessage(`Request ${action === "return" ? "returned" : `${action}d`}.`);
    } catch {
      setMessage("Action rejected because ownership, state, or availability changed.");
    }
  }

  return (
    <article className="tool-card">
      <ToolVisual compact name={request.toolName} category="Incoming request" status={request.status} />
      <div className="tool-card-body">
        <span className="category-label">Incoming request</span><h2>{request.toolName}</h2><p className="tool-description">Requested for {request.startDate} through {request.endDate}</p>
        <div className="condition-row"><span>Status</span><b className="status">{request.status}</b></div>
        <div className="actions">
          {request.status === "pending" ? <><button type="button" onClick={() => void act("approve")}>Approve request</button><button className="secondary" type="button" onClick={() => void act("decline")}>Decline</button></> : null}
          {request.status === "approved" ? <button type="button" onClick={() => void act("return")}>Mark returned</button> : null}
        </div>
        {message ? <p className={message.includes("rejected") ? "error" : "success"}>{message}</p> : null}
      </div>
    </article>
  );
}

export default function IncomingRequestsPage() {
  const requests = useQuery(api.loans.incoming, {});
  return (
    <>
      <section className="dashboard-heading"><div><span className="eyebrow muted-eyebrow">Your lending inbox</span><h1>Incoming requests</h1><p>Review dates, approve a handoff, and close the loop when a tool comes home.</p></div><div className="availability-pill"><span />{requests?.filter((request) => request.status === "pending").length ?? "—"} need attention</div></section>
      {requests === undefined ? <p className="notice">Loading incoming requests…</p> : null}
      {requests?.length === 0 ? <div className="empty-state"><span>↙</span><h2>Your inbox is clear</h2><p>New borrowing requests will appear here.</p></div> : null}
      <div className="tool-grid">{requests?.map((request) => <IncomingRequest key={request.loanId} request={request} />)}</div>
    </>
  );
}
