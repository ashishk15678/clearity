"use client";
import "./landing.css";
import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  FlaskConical,
  Menu,
  MousePointer2,
  Play,
  Send,
  Sparkles,
  Users,
  WandSparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

type DashboardView = "Overview" | "Sessions" | "Experiments";

const viewContent: Record<
  DashboardView,
  { title: string; first: string; second: string; third: string; note: string }
> = {
  Overview: {
    title: "Activation overview",
    first: "18,492",
    second: "42.6%",
    third: "4.8 min",
    note: "Activation lifted after the new workspace tour.",
  },
  Sessions: {
    title: "Session activity",
    first: "2,480",
    second: "68.4%",
    third: "6.2 min",
    note: "People pause most often during workspace setup.",
  },
  Experiments: {
    title: "Experiment results",
    first: "6 active",
    second: "+12.4%",
    third: "95%",
    note: "The shorter onboarding flow is leading this week.",
  },
};

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={
        footer ? "clarity-brand clarity-brand-footer" : "clarity-brand"
      }
      href="#top"
      aria-label="Clarity home"
    >
      <span>
        clarity<span className="clarity-brand-dot">.</span>
      </span>
    </a>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="clarity-header">
      <div className="clarity-header-inner">
        <Brand />
        <nav
          className={menuOpen ? "clarity-nav clarity-nav-open" : "clarity-nav"}
          aria-label="Main navigation"
        >
          <a href="/console" onClick={() => setMenuOpen(false)}>
            Platform
          </a>
          <a href="#stories" onClick={() => setMenuOpen(false)}>
            How it works
          </a>
          <a href="#privacy" onClick={() => setMenuOpen(false)}>
            Privacy
          </a>
          <a href="#faqs" onClick={() => setMenuOpen(false)}>
            FAQs
          </a>
        </nav>
        <a className="clarity-header-cta" href="/console">
          Explore platform <ArrowUpRight size={15} />
        </a>
        <button
          className="clarity-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}


function StorySection() {
  return (
    <section className="clarity-story-section" id="stories">
      <div className="clarity-section-heading">
        <h2>
          Understand the moment.
          <br />
          <em>Know what to do next.</em>
        </h2>
      </div>
      <div className="clarity-story-grid">
        <article className="clarity-story-card clarity-story-card-blue">
          <span className="clarity-story-label">
            <Activity size={14} /> THE SIGNAL
          </span>
          <h3>Clarity follows the customer journey.</h3>
          <p>
            See where people pause, what they try, and the moments that move
            them forward.
          </p>
          <div
            className="clarity-journey-demo"
            aria-label="Customer journey from signup to activation"
          >
            <div>
              <span className="clarity-journey-node">01</span>
              <b>Sign up</b>
              <small>100%</small>
              <i style={{ width: "100%" }} />
            </div>
            <ArrowRight size={15} />
            <div>
              <span className="clarity-journey-node">02</span>
              <b>Set up</b>
              <small>68%</small>
              <i style={{ width: "68%" }} />
            </div>
            <ArrowRight size={15} />
            <div>
              <span className="clarity-journey-node">03</span>
              <b>Activate</b>
              <small>42%</small>
              <i style={{ width: "42%" }} />
            </div>
          </div>
        </article>
        <article className="clarity-story-card clarity-story-card-ice">
          <span className="clarity-story-label">
            THE WHY
          </span>
          <h3>When something changes, find the reason.</h3>
          <p>
            Move from a metric shift to the sessions, segments, and experiments
            that explain it.
          </p>
          <div className="clarity-insight-demo">
            <div className="clarity-insight-demo-top">
              <span className="clarity-insight-icon">
                <WandSparkles size={15} />
              </span>
              <span>
                <strong>Clarity found a pattern</strong>
                <small>Based on 2,480 sessions</small>
              </span>
              <span className="clarity-demo-live">
                <i /> Live
              </span>
            </div>
            <p>
              New users who skip the workspace tour are <b>2.3× more likely</b>{" "}
              to leave before activation.
            </p>
            <button type="button">
              Explore these sessions <ArrowRight size={13} />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

function NotesSection() {
  return (
    <section className="clarity-notes-section">
      <div className="clarity-section-heading clarity-section-heading-centered">
        <h2>
          Every insight, ready
          <br />
          to <em>move your team forward.</em>
        </h2>
        <p>Turn a trail of events into a story your whole team can act on.</p>
      </div>
      <div className="clarity-report-stage">
        <div className="clarity-report-window">
          <div className="clarity-report-top">
            <div className="clarity-product-dots">
              <i />
              <i />
              <i />
            </div>
            <span>Clarity / Insights</span>
            <span className="clarity-report-date">
              This week <ChevronDown size={12} />
            </span>
          </div>
          <div className="clarity-report-content">
            <div className="clarity-report-aside">
              <span className="clarity-kicker">WEEKLY PRODUCT BRIEF</span>
              <h3>
                Activation is up.
                <br />
                Here&apos;s what changed.
              </h3>
              <p>
                Across 2,480 sessions, new customers are reaching value sooner
                than last week.
              </p>
              <div className="clarity-report-owner">
                <span className="clarity-avatar">C</span>
                <span>
                  Clarity AI<small>Generated moments ago</small>
                </span>
              </div>
            </div>
            <div className="clarity-report-findings">
              <article>
                <span className="clarity-finding-number">01</span>
                <div>
                  <strong>The new workspace tour is working</strong>
                  <p>People who finish the tour activate 31% more often.</p>
                </div>
                <span className="clarity-finding-change">+31%</span>
              </article>
              <article>
                <span className="clarity-finding-number">02</span>
                <div>
                  <strong>One setup step creates friction</strong>
                  <p>Session replays show a pause at team invitations.</p>
                </div>
                <span className="clarity-finding-change clarity-finding-neutral">
                  <ArrowDownRight size={14} /> 18%
                </span>
              </article>
              <article>
                <span className="clarity-finding-number">03</span>
                <div>
                  <strong>Try a guided invite flow</strong>
                  <p>A small experiment could help more teams get started.</p>
                </div>
                <span className="clarity-finding-action">
                  <ArrowUpRight size={14} />
                </span>
              </article>
            </div>
          </div>
        </div>
        <div className="clarity-report-glow" aria-hidden="true" />
      </div>
    </section>
  );
}

function PrivacySection() {
  const benefits = [
    {
      icon: Users,
      title: "Built for every team",
      text: "Give product, design, and engineering one shared view of the customer journey.",
    },
    {
      icon: MousePointer2,
      title: "Respectful by design",
      text: "Understand real behavior with thoughtful controls for privacy and data governance.",
    },
    {
      icon: FlaskConical,
      title: "Confident experiments",
      text: "Test meaningful changes, learn from the outcome, and keep the customer experience in focus.",
    },
  ];

  return (
    <section className="clarity-privacy-section" id="privacy">
      <div className="clarity-section-heading">
        <h2>
          Better product decisions,
          <br />
          <em>with people in mind.</em>
        </h2>
      </div>
      <div className="clarity-benefit-grid">
        {benefits.map(({ icon: Icon, title, text }, index) => (
          <article className="clarity-benefit-card" key={title}>
            <div
              className={`clarity-benefit-art clarity-benefit-art-${index + 1}`}
              aria-hidden="true"
            >
              {index === 0 && (
                <div className="clarity-team-art">
                  <span>A</span>
                  <span>M</span>
                  <span>J</span>
                  <b>One shared view</b>
                </div>
              )}
              {index === 1 && (
                <div className="clarity-shield-art">
                  <span>
                    <Check size={24} />
                  </span>
                  <i />
                  <i />
                  <i />
                </div>
              )}
              {index === 2 && (
                <div className="clarity-experiment-art">
                  <span>Control</span>
                  <b>+12.4%</b>
                  <span>Variant B</span>
                  <i />
                </div>
              )}
            </div>
            <div className="clarity-benefit-icon">
              <Icon size={17} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FAQSection() {
  const questions = [
    [
      "What is Clarity?",
      "Clarity brings product analytics, session replay, experimentation, and AI insights together so your team can understand what people do and why.",
    ],
    [
      "Who is Clarity for?",
      "Clarity is designed for product, design, research, and engineering teams who want to make better decisions with a shared view of customer behavior.",
    ],
    [
      "Can I connect Clarity to my existing tools?",
      "Clarity is designed to work alongside your product stack. Your team can bring behavioral signals together with the workflows you already use.",
    ],
    [
      "How does Clarity protect customer data?",
      "Privacy and governance are part of the product experience, with controls that help teams use behavioral data responsibly.",
    ],
    [
      "Can I try Clarity before talking to sales?",
      "Yes. Get started to explore the product and see how Clarity fits your team.",
    ],
  ];

  return (
    <section className="clarity-faq-section" id="faqs">
      <div className="clarity-faq-intro">
        <span className="clarity-kicker">A FEW GOOD QUESTIONS</span>
        <h2>Good to know.</h2>
        <p>Everything you need to get a clearer picture.</p>
      </div>
      <div className="clarity-faq-list">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <ChevronDown size={17} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="clarity-footer" id="get-started">
      <div className="clarity-footer-cta">
        <span className="clarity-footer-spark">
          <Sparkles size={19} />
        </span>
        <h2>
          See your product
          <br />
          <em>with fresh eyes.</em>
        </h2>
        <p>Bring every customer signal into focus.</p>
        <a href="#platform" className="clarity-footer-button">
          Explore the platform <ArrowRight size={16} />
        </a>
        <div
          className="clarity-footer-orbit clarity-footer-orbit-one"
          aria-hidden="true"
        >
          <Activity size={27} />
        </div>
        <div
          className="clarity-footer-orbit clarity-footer-orbit-two"
          aria-hidden="true"
        >
          <Sparkles size={23} />
        </div>
      </div>
      <div className="clarity-footer-bottom">
        <Brand footer />
        <nav aria-label="Footer navigation">
          <a href="#platform">Platform</a>
          <a href="#privacy">Privacy</a>
          <a href="#faqs">FAQs</a>
        </nav>
        <span>© 2026 Clarity</span>
      </div>
    </footer>
  );
}

// ─── SDK loader ───────────────────────────────────────────────────────────────
// Can't use a bare <script> tag in JSX — Next.js renders it as inert DOM.
// useEffect + createElement is the correct pattern for third-party scripts
// that need to run on the client.

function SdkLoader({
  apiKey,
  projectId,
  ingestUrl,
}: {
  apiKey: string;
  projectId: string;
  ingestUrl: string;
}) {
  useEffect(() => {
    if (document.querySelector('[data-clarity-sdk]')) return; // idempotent
    const s = document.createElement("script");
    s.src = "/clarity.js";
    s.setAttribute("data-clarity-sdk", "1");
    s.setAttribute("data-project-id", projectId);
    s.setAttribute("data-api-key", apiKey);
    s.setAttribute("data-ingest", ingestUrl);
    s.setAttribute("data-sample-rate", "1");
    s.defer = true;
    document.head.appendChild(s);
  }, [apiKey, projectId, ingestUrl]);
  return null;
}

export default function ClarityLanding() {
  const apiKey    = process.env.NEXT_PUBLIC_CLARITY_API_KEY    ?? "";
  const projectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "";
  const ingestUrl = (process.env.NEXT_PUBLIC_INGEST_URL ?? "").replace(/\/$/, "");
  return (
    <div className="clarity-site" id="top">
      <section className="clarity-hero">
        <div className="clarity-hero-landscape" aria-hidden="true" />
        <SiteHeader />
        <div className="clarity-hero-copy">
          <h1>
            See the story
            <br />
            behind every metric.
          </h1>
          <p>
            Clarity brings analytics, session replay, and experiments together —
            so you can understand what people do, and why.
          </p>
          <a  href="/console">
          <Button className="bg-linear-to-b from-indigo-400/80 py-5 mt-2 px-4 border-indigo-500 hover:border-indigo-500 text-white to-indigo-500 via-indigo-500">
            Explore the platform <ArrowRight size={15} />
          </Button>
          </a>
        </div>
     <Image className="mx-auto rounded-lg mt-14" src="/product-preview.png" alt="product-preview" width={1200} height={400} />
      </section>
      <main>
        <StorySection />
        <NotesSection />
        <PrivacySection />
        <FAQSection />
      </main>
      <SiteFooter />
      {/* Self-dogfooding: load the SDK only when both env vars are present */}
      {apiKey && projectId && ingestUrl && (
        <SdkLoader
          apiKey={apiKey}
          projectId={projectId}
          ingestUrl={ingestUrl}
        />
      )}
    </div>
  );
}
