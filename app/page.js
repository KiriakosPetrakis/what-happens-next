"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Spiral from "./Spiral";
import { LIVE_TOPIC, TIMELINES, FUTURE_SHOCK, CONFIDENCE_LABELS } from "./content";

const ALL_SCENARIOS = TIMELINES.flatMap((t) => t.scenarios.map((s) => ({ ...s, timeline: t.name })));

function siteUrl() {
  return typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";
}

function shareOnX(text, withUrl = true) {
  const params = new URLSearchParams(withUrl ? { text, url: siteUrl() } : { text });
  window.open(`https://x.com/intent/post?${params}`, "_blank", "noopener,noreferrer");
}

function buildPost(s) {
  return [
    `🔮 MY FUTURE · ${s.year}`,
    `${s.headline}.`,
    "",
    `${s.body.split(". ")[0].replace(/\.$/, "")}.`,
    "",
    `Speculative confidence: ${CONFIDENCE_LABELS[s.confidence]}${s.timeline ? ` · Timeline: ${s.timeline}` : ""}`,
    "",
    "What happens next? 👇",
    siteUrl(),
  ].join("\n");
}

function Confidence({ level }) {
  return (
    <div className="conf">
      <span className="conf-label">Speculative confidence</span>
      <span className="conf-bar" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <i key={i} className={i <= level ? "on" : ""} />
        ))}
      </span>
      <span className="conf-value">{CONFIDENCE_LABELS[level]}</span>
    </div>
  );
}

function ScenarioBody({ s }) {
  return (
    <>
      <div className="year">{s.year}</div>
      <div className="theme">{s.theme}</div>
      <h3>{s.headline}</h3>
      <p className="body">{s.body}</p>
      <dl>
        <dt>Why it could happen</dt>
        <dd>{s.why}</dd>
        <dt>Uncertainty</dt>
        <dd>{s.uncertainty}</dd>
      </dl>
      <Confidence level={s.confidence} />
    </>
  );
}

function Modal({ modal, onClose, onReroll, onShare }) {
  const closeRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => setCopied(false), [modal]);

  const { type, scenario: s } = modal;
  const post = type === "share" ? buildPost(s) : "";

  async function copy() {
    try {
      await navigator.clipboard.writeText(post);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={`modal modal-${type}`}
        role="dialog"
        aria-modal="true"
        aria-label={type === "share" ? "Share my future" : type === "shock" ? "Future shock" : "Random future"}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {type === "share" ? (
          <>
            <p className="modal-kicker">SHARE MY FUTURE</p>
            <div className="post-preview">
              <div className="post-head">
                <span className="post-avatar" aria-hidden="true" />
                <span>
                  <strong>You</strong> <em>· your post preview</em>
                </span>
              </div>
              <pre className="post-text">{post}</pre>
              <div className="post-card">
                <span className="post-card-title">WHAT HAPPENS NEXT?</span>
                <span className="post-card-sub">One discovery can change the next five years.</span>
              </div>
            </div>
            <div className="modal-actions">
              <button className="cta" onClick={() => shareOnX(post, false)}>
                <span>POST ON 𝕏</span>
              </button>
              <button className="ghost" onClick={copy}>
                {copied ? "Copied ✓" : "Copy text"}
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="modal-kicker">
              {type === "shock" ? "⚡ FUTURE SHOCK · LEAST EXPECTED" : `🎲 RANDOM FUTURE · ${s.timeline}`}
            </p>
            <div key={s.headline} className="modal-scenario">
              <ScenarioBody s={s} />
            </div>
            <div className="modal-actions">
              <button className="cta" onClick={() => onShare(s)}>
                <span>SHARE MY FUTURE</span>
              </button>
              {type === "random" && (
                <button className="ghost" onClick={onReroll}>
                  🎲 Another random future
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [stage, setStage] = useState("home"); // home → warp → future
  const [tIndex, setTIndex] = useState(0);
  const [switching, setSwitching] = useState(false);
  const [modal, setModal] = useState(null); // { type: "random" | "shock" | "share", scenario }
  const warpRef = useRef(0);
  const futureRef = useRef(null);
  const timeline = TIMELINES[tIndex];
  const closeModal = useCallback(() => setModal(null), []);

  function predict() {
    setStage("warp");
    warpRef.current = 1;
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      warpRef.current = 0.08;
      setStage("future");
    }, 1700);
  }

  function reset() {
    warpRef.current = 0;
    setModal(null);
    setTIndex(0);
    setStage("home");
    window.scrollTo({ top: 0 });
  }

  function randomFuture() {
    const current = modal?.scenario?.headline;
    const pool = ALL_SCENARIOS.filter((s) => s.headline !== current);
    setModal({ type: "random", scenario: pool[Math.floor(Math.random() * pool.length)] });
  }

  function futureShock() {
    warpRef.current = 0.6;
    setTimeout(() => (warpRef.current = 0.08), 700);
    setModal({ type: "shock", scenario: FUTURE_SHOCK });
  }

  function shareMyFuture(s) {
    setModal({ type: "share", scenario: s });
  }

  function anotherTimeline() {
    if (switching) return;
    setSwitching(true);
    warpRef.current = 0.45; // brief spiral pulse
    futureRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      setTIndex((i) => (i + 1) % TIMELINES.length);
      warpRef.current = 0.08;
      setSwitching(false);
    }, 550);
  }

  return (
    <main className={`stage-${stage}`}>
      <Spiral warpRef={warpRef} />
      <div className="vignette" aria-hidden="true" />

      {stage !== "future" && (
        <section className="hero">
          <p className="eyebrow">FUTURE SIGNAL / 2026</p>
          <h1>
            WHAT HAPPENS
            <br />
            NEXT?
          </h1>
          <p className="sub">One discovery can change the next five years.</p>

          <article className="topic">
            <header>
              <span className="live">
                <span className="dot" /> {LIVE_TOPIC.label}
              </span>
              <span className="updated">{LIVE_TOPIC.updated}</span>
            </header>
            <h2>{LIVE_TOPIC.title}</h2>
            <ul>
              {LIVE_TOPIC.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <nav className="sources" aria-label="Sources">
              <span>Sources</span>
              {LIVE_TOPIC.sources.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.name} ↗
                </a>
              ))}
            </nav>
          </article>

          <button className="cta" onClick={predict} disabled={stage === "warp"}>
            <span>PREDICT THE NEXT 5 YEARS</span>
          </button>
          <p className="fine">Curated content · no live AI, no live X feed</p>
        </section>
      )}

      {stage === "warp" && <p className="warp-text">Projecting timelines…</p>}

      {stage === "future" && (
        <section className="future" ref={futureRef}>
          <p className="eyebrow">FIVE POSSIBLE FUTURES</p>
          <h2 className="future-title">What happens next?</h2>
          <p className="disclaimer">
            <strong>Speculation, not prediction.</strong> These scenarios are written by hand from the sourced facts on
            the first screen. The confidence ratings are editorial judgment, not data or model output.
          </p>

          <div className="tools">
            <button className="chip" onClick={randomFuture}>
              🎲 Random future
            </button>
            <button className="chip chip-shock" onClick={futureShock}>
              ⚡ Future shock
            </button>
            <button className="chip" onClick={anotherTimeline} disabled={switching}>
              ↻ Another timeline
            </button>
          </div>

          <div className={`timeline-wrap ${switching ? "is-switching" : ""}`}>
            <p className="timeline-name" key={`name-${timeline.id}`}>
              <span>TIMELINE {timeline.id}</span> {timeline.name}
              <em>{timeline.tagline}</em>
            </p>

            <ol className="timeline" key={timeline.id}>
              {timeline.scenarios.map((s, i) => (
                <li key={s.year} className="card" style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
                  <ScenarioBody s={s} />
                  <button className="share-one" onClick={() => shareMyFuture({ ...s, timeline: timeline.name })}>
                    Share my future on 𝕏
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="actions">
            <button
              className="cta"
              onClick={() =>
                shareOnX(
                  "AI found new math in cryptography. The internet is going post-quantum. Here are 5 possible futures for 2027–2031.\n\nWHAT HAPPENS NEXT?"
                )
              }
            >
              <span>SHARE YOUR PREDICTION ON 𝕏</span>
            </button>
            <button className="ghost" onClick={anotherTimeline} disabled={switching}>
              Explore another timeline →
            </button>
            <button className="ghost" onClick={reset}>
              ← Back to the signal
            </button>
          </div>

          <footer className="foot">
            Facts:{" "}
            {LIVE_TOPIC.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && " · "}
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.name}
                </a>
              </span>
            ))}
            . Everything else on this page is speculation.
          </footer>
        </section>
      )}

      {modal && (
        <Modal modal={modal} onClose={closeModal} onReroll={randomFuture} onShare={shareMyFuture} />
      )}
    </main>
  );
}
