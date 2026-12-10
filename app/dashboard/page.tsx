"use client";

import { useMutation, useQuery } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import { useMemo, useState, type FormEvent } from "react";
import { ToolVisual } from "../../components/tool-visual";
import { api } from "../../convex/_generated/api";

const quickCategories = ["all", "Power tools", "Garden", "Access", "Cleaning"];
type CatalogTool = FunctionReturnType<typeof api.tools.catalog>[number];

function RequestForm({ tool }: { tool: CatalogTool }) {
  const request = useMutation(api.loans.request);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [message, setMessage] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    try {
      await request({ toolId: tool.toolId, startDate, endDate });
      setMessage("Request created.");
      setStartDate("");
      setEndDate("");
    } catch {
      setMessage("Request rejected. Check the dates and current availability.");
    }
  }

  return (
    <form className="request-form" onSubmit={submit}>
      <div className="date-fields">
        <label>From<input required min={today} type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} /></label>
        <label>Until<input required min={startDate || today} type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} /></label>
      </div>
      <button type="submit">Request to borrow</button>
      {message ? <p className={message === "Request created." ? "success" : "error"}>{message}</p> : null}
    </form>
  );
}

export default function AllToolsPage() {
  const tools = useQuery(api.tools.catalog, {});
  const [category, setCategory] = useState("all");
  const categories = useMemo(() => Array.from(new Set(tools?.map((tool) => tool.category) ?? [])).sort(), [tools]);
  const visible = tools?.filter((tool) => category === "all" || tool.category === category);
  const categoryOptions = Array.from(new Set([...quickCategories, ...categories]));

  return (
    <>
      <section className="dashboard-heading">
        <div><span className="eyebrow muted-eyebrow">Community collection</span><h1>What do you need today?</h1><p>Borrow useful gear from people nearby instead of buying it for one job.</p></div>
        <div className="availability-pill"><span />{tools?.filter((tool) => tool.available).length ?? "—"} available now</div>
      </section>

      <div className="category-bar" role="group" aria-label="Filter by category">
        {categoryOptions.slice(0, 6).map((item) => <button className={category === item ? "category-chip active" : "category-chip"} key={item} type="button" onClick={() => setCategory(item)}>{item === "all" ? "All tools" : item}</button>)}
      </div>

      {tools === undefined ? <div className="tool-grid"><div className="tool-card skeleton-card" /><div className="tool-card skeleton-card" /><div className="tool-card skeleton-card" /></div> : null}
      {visible?.length === 0 ? <div className="empty-state"><span>⌕</span><h2>No tools in this category yet</h2><p>Try another category or add one of your own.</p></div> : null}
      <div className="tool-grid dashboard-tool-grid">
        {visible?.map((tool) => (
          <article className="tool-card dashboard-tool-card" key={tool.toolId}>
            <ToolVisual name={tool.name} category={tool.category} status={tool.available ? "Available" : "On loan"} />
            <div className="tool-card-body">
              <div className="card-label-row"><span className="category-label">{tool.category}</span>{tool.trustedLender ? <span className="trusted-badge">✓ Trusted lender</span> : null}</div>
              <h2>{tool.name}</h2>
              <p className="tool-description">{tool.description}</p>
              <div className="condition-row"><span>Condition</span><b>{tool.condition}</b>{tool.isOwner ? <em>Your listing</em> : null}</div>
              {tool.available && !tool.isOwner ? <RequestForm tool={tool} /> : null}
              {!tool.available ? <p className="soft-notice">Currently unavailable. Check back soon.</p> : null}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
