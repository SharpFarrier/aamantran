"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X, ArrowRight, Sparkles, Hand } from "lucide-react";
import { EXPERIENCES, waLink, type Experience } from "@/lib/site";

/**
 * Interactive experiences. Each card shows its cover with "Watch" (silent looping preview in a
 * phone-shaped viewer) and "Try it live" (opens the real sample invitation in a new tab).
 */
export default function ExperienceGallery() {
  const [open, setOpen] = useState<Experience | null>(null);

  return (
    <>
      <div className={`xp-grid${EXPERIENCES.length < 3 ? " few" : ""}`}>
        {EXPERIENCES.map((x) => (
          <div key={x.slug} className="xp-card">
            <button type="button" className="xp-cover" onClick={() => setOpen(x)} aria-label={`Watch the ${x.name} preview`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/experiences/${x.slug}.webp`} alt={`${x.name} interactive invitation`} loading="lazy" draggable={false} />
              <span className="xp-badge">Interactive</span>
              <span className="xp-watch"><Play size={12} fill="currentColor" /> Watch</span>
            </button>
            <div className="xp-meta">
              <div className="xp-name">{x.name}</div>
              <p className="xp-line">{x.line}</p>
              <div className="xp-how"><span><Hand size={13} /></span>{x.how}</div>
              <div className="xp-actions">
                <a className="xp-try" href={x.demo} target="_blank" rel="noopener noreferrer"><Sparkles size={13} /> Try it live</a>
                <a className="xp-enq" href={waLink(`Hi Aamantran! I love the ${x.name} invitation and would like to know more.`)} target="_blank" rel="noopener noreferrer">Enquire</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {open && <Viewer x={open} onClose={() => setOpen(null)} />}

      <style>{`
        .xp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
        .xp-grid.few{grid-template-columns:repeat(auto-fit,minmax(0,340px));justify-content:center}
        .xp-card{border-radius:var(--radius);overflow:hidden;border:1px solid var(--line);background:var(--cream);
          box-shadow:0 18px 40px -28px rgba(110,28,43,.3);transition:transform .25s ease,box-shadow .25s ease}
        .xp-card:hover{transform:translateY(-4px);box-shadow:0 26px 50px -28px rgba(110,28,43,.45)}
        .xp-cover{all:unset;cursor:pointer;display:block;width:100%;position:relative;aspect-ratio:9/14;background:#241a2e;overflow:hidden}
        .xp-cover img{width:100%;height:100%;object-fit:cover;object-position:center 35%;display:block;user-select:none;-webkit-user-drag:none;pointer-events:none}
        .xp-cover:focus-visible{outline:2px solid var(--gold);outline-offset:-3px}
        .xp-badge{position:absolute;top:12px;right:12px;font-family:var(--font-ui);font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;
          background:var(--gold);color:#3a2a24;padding:4px 10px;border-radius:999px}
        .xp-watch{position:absolute;left:14px;bottom:14px;display:inline-flex;gap:6px;align-items:center;font-family:var(--font-ui);font-size:.74rem;
          color:#fff;background:rgba(20,10,10,.45);padding:6px 12px;border-radius:999px;backdrop-filter:blur(4px)}
        .xp-meta{padding:16px 18px 20px}
        .xp-name{font-family:var(--font-display);font-size:1.4rem;color:var(--maroon)}
        .xp-line{font-size:1.06rem;color:var(--ink-soft);margin-top:2px;line-height:1.4}
        .xp-how{display:flex;gap:8px;align-items:center;margin-top:10px;font-family:var(--font-ui);font-size:.8rem;color:var(--ink)}
        .xp-how span{width:24px;height:24px;border-radius:50%;background:var(--paper);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--maroon)}
        .xp-actions{display:flex;gap:8px;margin-top:14px}
        .xp-try,.xp-enq{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;font-family:var(--font-ui);font-size:.8rem;
          padding:10px 0;border-radius:999px;white-space:nowrap}
        .xp-try{background:var(--maroon);color:#fff}
        .xp-try:hover{background:var(--maroon-2)}
        .xp-enq{border:1px solid var(--line);background:#fff;color:var(--ink)}
        .xp-try:focus-visible,.xp-enq:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
        @media (max-width:1000px){.xp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media (max-width:640px){.xp-grid,.xp-grid.few{grid-template-columns:minmax(0,1fr);gap:22px}.xp-cover{aspect-ratio:4/5}}
      `}</style>
    </>
  );
}

function Viewer({ x, onClose }: { x: Experience; onClose: () => void }) {
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    vid.current?.play().catch(() => {});
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <div className="xv" role="dialog" aria-modal="true" aria-label={`${x.name} preview`} onClick={onClose}>
      <div className="xv-inner" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="xv-close" onClick={onClose} aria-label="Close preview"><X size={20} /></button>
        <div className="xv-phone" onContextMenu={(e) => e.preventDefault()}>
          <video
            ref={vid}
            src={`/experiences/${x.slug}.mp4`}
            poster={`/experiences/${x.slug}.webp`}
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
          />
        </div>
        <div className="xv-side">
          <div className="eyebrow">Interactive · on every plan</div>
          <div className="xv-name">{x.name}</div>
          <p className="xv-note">{x.line}</p>
          <a className="btn" style={{ background: "var(--gold)", color: "#3a2a24" }} href={waLink(`Hi Aamantran! I love the ${x.name} invitation and would like to know more.`)} target="_blank" rel="noopener noreferrer">
            Enquire about this one <ArrowRight size={16} />
          </a>
          <a className="btn" style={{ marginTop: 10, background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,.4)" }} href={x.demo} target="_blank" rel="noopener noreferrer">
            Try it live <Sparkles size={15} />
          </a>
        </div>
      </div>

      <style>{`
        .xv{position:fixed;inset:0;z-index:100;background:rgba(30,12,16,.78);backdrop-filter:blur(6px);
          display:flex;align-items:center;justify-content:center;padding:20px;animation:xvf .25s ease}
        @keyframes xvf{from{opacity:0}to{opacity:1}}
        .xv-inner{position:relative;display:flex;align-items:center;gap:36px;max-height:100%}
        .xv-phone{height:min(80vh,720px);aspect-ratio:9/16;border-radius:28px;overflow:hidden;background:#000;
          box-shadow:0 0 0 8px #1b1214,0 30px 80px -20px rgba(0,0,0,.7)}
        .xv-phone video{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
        .xv-side{max-width:300px;color:#f3e3cf;display:flex;flex-direction:column;align-items:flex-start}
        .xv-side .eyebrow{color:var(--gold-2)}
        .xv-name{font-family:var(--font-display);font-size:2.2rem;color:#fff;margin:8px 0 6px;line-height:1.1}
        .xv-note{font-family:var(--font-ui);font-size:.92rem;color:#e8d3bd;margin-bottom:22px}
        .xv-close{all:unset;cursor:pointer;position:absolute;top:-6px;right:-6px;transform:translate(100%,-100%);
          width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;display:flex;align-items:center;justify-content:center}
        .xv-close:focus-visible{outline:2px solid var(--gold)}
        @media (max-width:720px){
          .xv{padding:14px}
          .xv-inner{flex-direction:column;gap:16px}
          .xv-phone{height:min(68vh,620px);border-radius:20px;box-shadow:0 0 0 5px #1b1214,0 30px 80px -20px rgba(0,0,0,.7)}
          .xv-side{text-align:center;max-width:none;align-items:center}
          .xv-name{font-size:1.5rem;margin:4px 0}
          .xv-note{display:none}
          .xv-close{top:0;right:0;transform:translate(30%,-30%)}
        }
      `}</style>
    </div>
  );
}
