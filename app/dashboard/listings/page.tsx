"use client";

import { useMutation, useQuery } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import { useState, type FormEvent } from "react";
import { ToolVisual } from "../../../components/tool-visual";
import { api } from "../../../convex/_generated/api";

type Listing = FunctionReturnType<typeof api.tools.mine>[number];
type Condition = Listing["condition"];
const conditions: Condition[] = ["excellent", "good", "fair", "worn"];

function ListingForm({ listing }: { listing?: Listing }) {
  const create = useMutation(api.tools.create);
  const edit = useMutation(api.tools.edit);
  const [name, setName] = useState(listing?.name ?? "");
  const [category, setCategory] = useState(listing?.category ?? "");
  const [condition, setCondition] = useState<Condition>(listing?.condition ?? "good");
  const [description, setDescription] = useState(listing?.description ?? "");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    try {
      const input = { name, category, condition, description };
      if (listing) await edit({ toolId: listing.toolId, ...input });
      else {
        await create(input);
        setName("");
        setCategory("");
        setDescription("");
      }
      setMessage(listing ? "Listing updated." : "Listing created.");
    } catch {
      setMessage("Listing rejected. Check each field and your ownership.");
    }
  }

  return (
    <form className="stack listing-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Name<input required maxLength={80} placeholder="e.g. Cordless drill" value={name} onChange={(event) => setName(event.target.value)} /></label>
        <label>Category<input required maxLength={40} placeholder="e.g. Power tools" value={category} onChange={(event) => setCategory(event.target.value)} /></label>
        <label>Condition<select value={condition} onChange={(event) => setCondition(event.target.value as Condition)}>{conditions.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
      </div>
      <label>Description<textarea required maxLength={280} placeholder="What should a borrower know about this tool?" value={description} onChange={(event) => setDescription(event.target.value)} /></label>
      <div className="form-footer"><small>Keep it clear, helpful, and honest.</small><button type="submit">{listing ? "Save changes" : "Create listing"}</button></div>
      {message ? <p className={message.includes("rejected") ? "error" : "success"}>{message}</p> : null}
    </form>
  );
}

function ExistingListing({ listing }: { listing: Listing }) {
  const remove = useMutation(api.tools.removeOwn);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(false);
  async function deleteListing() {
    setMessage("");
    try {
      await remove({ toolId: listing.toolId });
      setMessage("Listing removed.");
    } catch {
      setMessage("Listing could not be removed.");
    }
  }
  return (
    <article className="tool-card listing-card">
      <ToolVisual compact name={listing.name} category={listing.category} status={listing.available ? "Available" : "On loan"} />
      <div className="tool-card-body">
        <span className="category-label">{listing.category}</span>
        <h2>{listing.name}</h2>
        <p className="tool-description">{listing.description}</p>
        <div className="condition-row"><span>Condition</span><b>{listing.condition}</b></div>
        <div className="actions"><button className="secondary" type="button" onClick={() => setEditing((value) => !value)}>{editing ? "Close editor" : "Edit listing"}</button><button className="danger ghost-danger" type="button" onClick={deleteListing}>Delete</button></div>
        {editing ? <div className="inline-editor"><ListingForm listing={listing} /></div> : null}
        {message ? <p className={message.includes("could not") ? "error" : "success"}>{message}</p> : null}
      </div>
    </article>
  );
}

export default function MyListingsPage() {
  const listings = useQuery(api.tools.mine, {});
  return (
    <>
      <section className="dashboard-heading"><div><span className="eyebrow muted-eyebrow">Your shared shelf</span><h1>My tools</h1><p>Add useful things, keep details current, and help the community borrow with confidence.</p></div><div className="availability-pill"><span />{listings?.length ?? "—"} active listings</div></section>
      <section className="card create-listing-card">
        <div className="create-card-heading"><div className="create-icon">＋</div><div><h2>Share another tool</h2><p>It only takes a minute to add something useful.</p></div></div>
        <ListingForm />
      </section>
      <div className="subsection-heading"><div><h2>Active listings</h2><p>Everything you are currently sharing.</p></div></div>
      {listings === undefined ? <p className="notice">Loading your tools…</p> : null}
      {listings?.length === 0 ? <div className="empty-state"><span>🧰</span><h2>Your shelf is empty</h2><p>Add your first tool above and start sharing.</p></div> : null}
      <div className="tool-grid">{listings?.map((listing) => <ExistingListing key={listing.toolId} listing={listing} />)}</div>
    </>
  );
}
