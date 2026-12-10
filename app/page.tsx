"use client";

import { SignInButton } from "@clerk/nextjs";
import { Authenticated, AuthLoading, Unauthenticated, useQuery } from "convex/react";
import Link from "next/link";
import { Brand } from "../components/brand";
import { ToolVisual } from "../components/tool-visual";
import { api } from "../convex/_generated/api";

export default function Home() {
  const tools = useQuery(api.tools.publicAvailable, {});
  const toolCount = tools?.length ?? 0;

  return (
    <div className="site-frame">
      <header className="public-header">
        <Brand />
        <nav className="public-nav" aria-label="Main navigation">
          <a href="#tools">Browse tools</a>
          <a href="#how-it-works">How it works</a>
          <a href="#community">Community</a>
        </nav>
        <div className="header-actions">
          <Unauthenticated>
            <SignInButton mode="redirect">
              <button className="ghost-button" type="button">Sign in</button>
            </SignInButton>
            <Link className="button-link button-small" href="/sign-up">Join the loop</Link>
          </Unauthenticated>
          <Authenticated>
            <Link className="button-link button-small" href="/dashboard">Open dashboard</Link>
          </Authenticated>
          <AuthLoading><span className="muted">Checking sign-in…</span></AuthLoading>
        </div>
      </header>

      <main>
        <section className="hero page-shell">
          <div className="hero-copy">
            <span className="eyebrow"><span /> Share more. Buy less.</span>
            <h1>Your neighborhood<br /><em>tool shed.</em></h1>
            <p className="hero-lead">
              Borrow the things you need from people nearby, and give the tools sitting in your garage a second life.
            </p>
            <div className="hero-actions">
              <a className="button-link button-large" href="#tools">Explore available tools <span aria-hidden="true">→</span></a>
              <a className="text-link" href="#how-it-works">See how it works</a>
            </div>
            <div className="trust-row" aria-label="Community benefits">
              <span><b>✓</b> Free to join</span>
              <span><b>✓</b> Neighbor powered</span>
              <span><b>✓</b> Less waste</span>
            </div>
          </div>

          <div className="hero-showcase" aria-label="Popular shared tools">
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="showcase-card showcase-main">
              <div className="showcase-image"><span>⚙️</span></div>
              <div>
                <span className="mini-label">Popular nearby</span>
                <h2>Cordless drill</h2>
                <p>Power tools · Available today</p>
              </div>
            </div>
            <div className="floating-tool floating-tool-one"><span>🪜</span><b>Ladder</b></div>
            <div className="floating-tool floating-tool-two"><span>🌿</span><b>Garden kit</b></div>
            <div className="community-bubble">
              <span className="avatar avatar-one">M</span>
              <span className="avatar avatar-two">J</span>
              <span className="avatar avatar-three">A</span>
              <p><strong>Local sharing</strong><br />made simple</p>
            </div>
          </div>
        </section>

        <section className="impact-strip" id="community">
          <div className="page-shell impact-grid">
            <div><strong>{tools === undefined ? "—" : toolCount}</strong><span>tools ready to borrow</span></div>
            <div><strong>£0</strong><span>cost to join</span></div>
            <div><strong>100%</strong><span>community powered</span></div>
            <div><strong>24/7</strong><span>online catalog</span></div>
          </div>
        </section>

        <section className="catalog-section page-shell" id="tools" aria-labelledby="available-tools">
          <div className="section-heading">
            <div>
              <span className="eyebrow muted-eyebrow">Available around the corner</span>
              <h2 id="available-tools">Find what you need</h2>
              <p>Useful gear, shared by real people in the community.</p>
            </div>
            <Link className="text-link desktop-link" href="/sign-up">List your own tool <span aria-hidden="true">→</span></Link>
          </div>

          {tools === undefined ? (
            <div className="tool-grid" aria-label="Loading tools">
              {[0, 1, 2].map((item) => <div className="tool-card skeleton-card" key={item} />)}
            </div>
          ) : null}
          {tools?.length === 0 ? (
            <div className="empty-state">
              <span>🧰</span>
              <h3>The neighborhood shelf is ready</h3>
              <p>Be the first person to add a tool and start the loop.</p>
              <Link className="button-link" href="/sign-up">Add the first tool</Link>
            </div>
          ) : null}
          <div className="tool-grid">
            {tools?.map((tool, index) => (
              <article className="tool-card" key={`${tool.name}-${tool.category}-${index}`}>
                <ToolVisual name={tool.name} category={tool.category} status="Available" />
                <div className="tool-card-body">
                  <span className="category-label">{tool.category}</span>
                  <h3>{tool.name}</h3>
                  <div className="tool-meta">
                    <span>Shared nearby</span>
                    <Link href="/sign-up" aria-label={`Sign up to borrow ${tool.name}`}>Borrow <span aria-hidden="true">→</span></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="page-shell">
            <div className="section-heading centered-heading">
              <div>
                <span className="eyebrow muted-eyebrow">Three simple steps</span>
                <h2>Sharing feels this easy</h2>
                <p>No marketplace clutter. Just useful things moving between good neighbors.</p>
              </div>
            </div>
            <div className="steps-grid">
              <article><span className="step-number">01</span><div className="step-icon">⌕</div><h3>Discover</h3><p>Browse tools available in your community and choose what fits the job.</p></article>
              <article><span className="step-number">02</span><div className="step-icon">↗</div><h3>Request</h3><p>Pick your dates and send a clear borrowing request to the owner.</p></article>
              <article><span className="step-number">03</span><div className="step-icon">↺</div><h3>Return & repeat</h3><p>Bring it back when you are done and keep the sharing loop moving.</p></article>
            </div>
          </div>
        </section>

        <section className="closing-cta page-shell">
          <div>
            <span className="eyebrow light-eyebrow">Your garage can do more</span>
            <h2>Have something useful gathering dust?</h2>
            <p>List it in minutes and help someone nearby finish their next project.</p>
          </div>
          <Link className="button-link button-light" href="/sign-up">Share a tool <span aria-hidden="true">→</span></Link>
        </section>
      </main>

      <footer className="site-footer page-shell">
        <Brand />
        <p>Borrow what you need. Lend what you don&apos;t.</p>
        <span>Built for better neighborhoods.</span>
      </footer>
    </div>
  );
}
