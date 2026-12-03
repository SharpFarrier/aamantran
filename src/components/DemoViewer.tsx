"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, RotateCcw } from "lucide-react";
import { DESIGNS, TIERS, PLAN_MATRIX, waLink, type Design, type PlanId } from "@/lib/site";

/**
 * Live demo of one design. The invitation itself is a protected, watermarked copy
 * served from /demo-src/<slug>.html — it only runs on amntrn.in and never sends RSVPs.
 * The plan switch reloads it with ?plan= so visitors see exactly what each plan adds.
 */

// designs whose demo is a fixed layout (plan switch only changes the feature list)
const FIXED_LAYOUT = new Set(["lotus-courtyard"]);

export default function DemoViewer({ design }: { design: Design }) {
  const [plan, setPlan] = useState<PlanId>("signature");
  const [reload, setReload] = useState(0);
  const tier = TIERS.find((t) => t.id === plan)!;
  const col = ({ classic: 0, signature: 1, bespoke: 2 } as const)[plan];
  const src = `/demo-src/${design.slug}.html?plan=${plan}`;
  const briefHref = `/brief?design=${design.slug}&plan=${plan}`;
  const others = DESIGNS.filter((d) => d.slug !== design.slug).slice(0, 4);
  const wa = waLink(`Hi Aamantran! I tried the ${design.name} demo and I'm interested in the ${tier.name} plan.`);

  return (
    <section className="demo">
      <div className="demo-wrap container">
        {/* ---- left: about + plan switch ---- */}
        <div className="demo-side">
          <span className="demo-pill">Live demo</span>
          <h1 className="demo-title">{design.name}</h1>
          <p className="demo-lead">
            This is exactly what your guests receive. Tap to open, scratch the save-the-date and send a test RSVP —
            nothing is sent anywhere.
          </p>

          <div className="seg" role="tablist" aria-label="Choose a plan">
            {TIERS.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={plan === t.id}
                className={plan === t.id ? "on" : ""} onClick={() => setPlan(t.id)}>
                {t.name}
              </button>
            ))}
          </div>

          <ul className="feat">
            {PLAN_MATRIX.map((row) => {
              const v = row.values[col];
              const off = v === "—";
              return (
                <li key={row.label} className={off ? "off" : ""}>
                  {!off && <Check size={15} />}
                  <span>{row.label}{!off && v !== "✓" ? `: ${v}` : ""}</span>
                </li>
              );
            })}
          </ul>
          {FIXED_LAYOUT.has(design.slug) && (
            <p className="demo-fine">This design&apos;s demo shows its full layout; plan features are switched on when we personalise it.</p>
          )}
        </div>

        {/* ---- centre: the invitation ---- */}
        <div className="demo-phone-wrap">
          <div className="demo-mbar">
            <div className="seg seg-sm">
              {TIERS.map((t) => (
                <button key={t.id} type="button" className={plan === t.id ? "on" : ""} onClick={() => setPlan(t.id)}>{t.name}</button>
              ))}
            </div>
            <Link className="demo-mcta" href={briefHref}>Use this <ArrowRight size={14} /></Link>
          </div>
          <div className="demo-phone">
            <iframe key={`${src}#${reload}`} src={src} title={`${design.name} live demo`} />
          </div>
          <button type="button" className="demo-restart" onClick={() => setReload((n) => n + 1)}>
            <RotateCcw size={14} /> Start again
          </button>
        </div>

        {/* ---- right: price + actions ---- */}
        <div className="demo-side demo-right">
          <div className="demo-small">{tier.name} plan</div>
          <div className="demo-price">{tier.price}</div>
          <div className="demo-small">All designs are available on every plan</div>
          <Link className="btn btn-primary demo-btn" href={briefHref}>Use this design <ArrowRight size={16} /></Link>
          <a className="btn btn-ghost demo-btn" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> Ask on WhatsApp</a>
          <div className="demo-small" style={{ marginTop: 28 }}>More designs</div>
          <div className="demo-others">
            {others.map((d) => (
              <Link key={d.slug} href={`/demo/${d.slug}`} title={d.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/designs/${d.slug}.webp`} alt={d.name} loading="lazy" draggable={false} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .demo{padding:36px 0 56px}
        .demo-wrap{display:grid;grid-template-columns:1fr 380px 1fr;gap:40px;align-items:start}
        .demo-pill{display:inline-block;font-family:var(--font-ui);font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);border:1px solid var(--gold);padding:4px 12px;border-radius:999px}
        .demo-title{font-family:var(--font-display);font-weight:400;font-size:clamp(2rem,4vw,2.6rem);color:var(--maroon);line-height:1.1;margin-top:14px}
        .demo-lead{color:var(--ink-soft);margin-top:12px;font-size:1.1rem;line-height:1.45}
        .seg{display:inline-flex;margin-top:24px;border:1px solid var(--line);border-radius:999px;padding:4px;background:var(--cream)}
        .seg button{all:unset;cursor:pointer;font-family:var(--font-ui);font-size:.85rem;padding:8px 16px;border-radius:999px;color:var(--ink-soft)}
        .seg button.on{background:var(--maroon);color:#fff}
        .seg button:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
        .feat{list-style:none;margin-top:20px;display:grid;gap:9px}
        .feat li{display:flex;gap:8px;align-items:flex-start;font-family:var(--font-ui);font-size:.86rem;color:var(--ink)}
        .feat li svg{color:var(--maroon);flex:none;margin-top:2px}
        .feat li.off{color:#bba996;text-decoration:line-through;padding-left:23px}
        .demo-fine{font-family:var(--font-ui);font-size:.75rem;color:var(--muted);margin-top:14px}
        .demo-phone-wrap{display:flex;flex-direction:column;align-items:center}
        .demo-phone{width:380px;height:min(780px,calc(100vh - 150px));min-height:620px;border-radius:40px;border:10px solid #2b2420;overflow:hidden;background:#000;
          box-shadow:0 40px 80px -40px rgba(60,20,20,.55)}
        .demo-phone iframe{width:100%;height:100%;border:0;display:block;background:#fff}
        .demo-restart{all:unset;cursor:pointer;margin-top:14px;font-family:var(--font-ui);font-size:.8rem;color:var(--ink-soft);display:inline-flex;gap:6px;align-items:center}
        .demo-mbar{display:none}
        .demo-small{font-family:var(--font-ui);font-size:.8rem;color:var(--muted)}
        .demo-price{font-family:var(--font-display);font-size:2.2rem;color:var(--maroon);margin:4px 0 2px}
        .demo-btn{display:flex;justify-content:center;width:100%;margin-top:14px}
        .demo-others{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px}
        .demo-others img{width:100%;aspect-ratio:9/14;object-fit:cover;border-radius:10px;border:1px solid var(--line)}
        @media (max-width:1060px){.demo-wrap{grid-template-columns:1fr 380px}.demo-right{grid-column:1 / -1}}
        @media (max-width:760px){
          .demo{padding:0 0 40px}
          .demo-wrap{display:flex;flex-direction:column;gap:28px;padding:0}
          .demo-phone-wrap{order:-1;width:100%}
          .demo-mbar{display:flex;gap:8px;align-items:center;justify-content:space-between;width:100%;padding:8px 10px;background:var(--cream);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5}
          .seg-sm{margin:0;padding:3px}.seg-sm button{font-size:.75rem;padding:7px 10px}
          .demo-mcta{font-family:var(--font-ui);font-size:.8rem;background:var(--maroon);color:#fff;padding:8px 12px;border-radius:999px;display:inline-flex;gap:4px;align-items:center;white-space:nowrap}
          .demo-phone{width:100%;height:calc(100svh - 120px);min-height:520px;border:0;border-radius:0;box-shadow:none}
          .demo-side{padding:0 20px}
          .demo-side .seg{display:none}
          .demo-right{padding-bottom:10px}
        }
      `}</style>
    </section>
  );
}
