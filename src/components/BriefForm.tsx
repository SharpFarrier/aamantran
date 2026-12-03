"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Trash2, Send } from "lucide-react";
import { DESIGNS, TIERS, INVITATION, waLink } from "@/lib/site";

type EventRow = { name: string; date: string; time: string; venue: string; city: string };

const PLAN_OPTIONS = [
  ...TIERS.map((t) => ({ id: t.id, label: t.name, price: t.price, note: t.note })),
  { id: "invitation", label: "Invitation only", price: INVITATION.price, note: "Animated image / video" },
] as const;
type PlanChoice = (typeof PLAN_OPTIONS)[number]["id"];

const PALETTES: { name: string; colors: string[] }[] = [
  { name: "Emerald & gold", colors: ["#1f4d3a", "#c9a24c"] },
  { name: "Maroon & gold", colors: ["#5a1626", "#d4a54e"] },
  { name: "Cream & gold", colors: ["#f6f0e1", "#b8902f"] },
  { name: "Ivory & charcoal", colors: ["#f7f4ee", "#2b2b2b"] },
  { name: "Blush & sage", colors: ["#f2d4d2", "#9fb59a"] },
  { name: "Sea blue & sand", colors: ["#2f7f8f", "#f3ece0"] },
  { name: "Teak & brass", colors: ["#20170f", "#c08a3e"] },
  { name: "Surprise me", colors: [] },
];

const ELEMENTS = [
  "Florals", "Lotus", "Peacock", "Arches & palaces", "Temple & brass lamps",
  "Jasmine", "Waves & beach", "Minimal — no ornament", "Mandap", "Our own photos",
];

const PRICE: Record<string, number> = { classic: 6999, signature: 9999, bespoke: 15999, invitation: 2999 };
const EXTRA_EVENT = 1500;
const MONOGRAM = 999;
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

const emptyEvent = (name = ""): EventRow => ({ name, date: "", time: "", venue: "", city: "" });

export default function BriefForm() {
  const [you, setYou] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState<PlanChoice>("signature");
  const [design, setDesign] = useState("Not sure yet");
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [events, setEvents] = useState<EventRow[]>([emptyEvent("Wedding")]);
  const [palettes, setPalettes] = useState<string[]>([]);
  const [paletteOther, setPaletteOther] = useState("");
  const [elements, setElements] = useState<string[]>([]);
  const [monogram, setMonogram] = useState(false);
  const [monoLetters, setMonoLetters] = useState("");
  const [rsvpWa, setRsvpWa] = useState("");
  const [rush, setRush] = useState(false);
  const [notes, setNotes] = useState("");
  const [err, setErr] = useState("");

  // arriving from a live demo: /brief?design=<slug>&plan=<plan>
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const d = DESIGNS.find((x) => x.slug === q.get("design"));
    if (d) setDesign(d.name);
    const pl = q.get("plan");
    if (pl && PLAN_OPTIONS.some((o) => o.id === pl)) setPlan(pl as PlanChoice);
  }, []);

  const isWebsite = plan !== "invitation";
  const monogramIncluded = plan === "bespoke";

  const estimate = useMemo(() => {
    let total = PRICE[plan];
    const lines: string[] = [`${PLAN_OPTIONS.find((p) => p.id === plan)!.label} ${inr(PRICE[plan])}`];
    const extra = isWebsite ? Math.max(0, events.length - 1) : 0;
    if (extra) { total += extra * EXTRA_EVENT; lines.push(`${extra} extra event${extra > 1 ? "s" : ""} ${inr(extra * EXTRA_EVENT)}`); }
    if (monogram && !monogramIncluded) { total += MONOGRAM; lines.push(`Monogram ${inr(MONOGRAM)}`); }
    if (rush) { total += 1500; lines.push(`Same-day rush ${inr(1500)}`); }
    return { total, lines };
  }, [plan, events.length, monogram, monogramIncluded, rush, isWebsite]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const setEv = (i: number, k: keyof EventRow, v: string) =>
    setEvents((evs) => evs.map((e, j) => (j === i ? { ...e, [k]: v } : e)));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!you.trim()) return setErr("Please add your name.");
    if (phone.replace(/\D/g, "").length < 10) return setErr("Please add your WhatsApp number.");
    if (!p1.trim() || !p2.trim()) return setErr("Please add both names for the invitation.");
    if (!events[0].date.trim()) return setErr("Please add the date of your main event.");
    setErr("");

    const L: string[] = [];
    L.push("*Wedding brief — Aamantran*", "");
    L.push(`From: ${you.trim()} (${phone.trim()})`);
    L.push(`Plan: ${PLAN_OPTIONS.find((p) => p.id === plan)!.label}`);
    if (isWebsite) L.push(`Design: ${design}`);
    L.push("", `*Couple:* ${p1.trim()} & ${p2.trim()}`, "");
    L.push("*Events*");
    events.forEach((ev, i) => {
      const parts = [ev.date, ev.time, [ev.venue, ev.city].filter(Boolean).join(", ")].filter((x) => x.trim());
      L.push(`${i + 1}. ${ev.name.trim() || "Event"} — ${parts.join(" · ") || "details to follow"}`);
    });
    L.push("");
    const pal = [...palettes, paletteOther.trim()].filter(Boolean);
    L.push(`*Colours:* ${pal.length ? pal.join(", ") : "Open to suggestions"}`);
    L.push(`*Elements we love:* ${elements.length ? elements.join(", ") : "Open to suggestions"}`);
    if (monogram || monogramIncluded) L.push(`*Monogram:* ${monoLetters.trim() || "Yes — letters to confirm"}`);
    if (plan === "classic" && rsvpWa.trim()) L.push(`*RSVPs to WhatsApp:* ${rsvpWa.trim()}`);
    if (rush) L.push("*Same-day rush:* Yes");
    if (notes.trim()) L.push("", `*Notes:* ${notes.trim()}`);
    L.push("", `Estimate: ${inr(estimate.total)}`);

    window.location.href = waLink(L.join("\n"));
  }

  return (
    <form className="brief" onSubmit={submit} noValidate>
      {/* ----- about you ----- */}
      <fieldset>
        <legend>About you</legend>
        <div className="row2">
          <label>Your name<input value={you} onChange={(e) => setYou(e.target.value)} autoComplete="name" placeholder="Full name" /></label>
          <label>Your WhatsApp number<input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" /></label>
        </div>
      </fieldset>

      {/* ----- plan ----- */}
      <fieldset>
        <legend>Your plan</legend>
        <div className="plans">
          {PLAN_OPTIONS.map((p) => (
            <button type="button" key={p.id} className={`plan${plan === p.id ? " on" : ""}`} onClick={() => setPlan(p.id)}>
              <span className="pl-name">{p.label}</span>
              <span className="pl-price">{p.price}</span>
              <span className="pl-note">{p.note}</span>
            </button>
          ))}
        </div>
        {isWebsite && (
          <label style={{ marginTop: 16 }}>
            Design
            <select value={design} onChange={(e) => setDesign(e.target.value)}>
              <option>Not sure yet</option>
              {DESIGNS.map((d) => <option key={d.slug}>{d.name}</option>)}
            </select>
          </label>
        )}
      </fieldset>

      {/* ----- couple ----- */}
      <fieldset>
        <legend>Names on the invitation</legend>
        <div className="row2">
          <label>First name<input value={p1} onChange={(e) => setP1(e.target.value)} placeholder="e.g. Riya" /></label>
          <label>Second name<input value={p2} onChange={(e) => setP2(e.target.value)} placeholder="e.g. Arjun" /></label>
        </div>
      </fieldset>

      {/* ----- events ----- */}
      <fieldset>
        <legend>Events</legend>
        <p className="hint">{isWebsite ? "Your plan covers one event; each additional function is ₹1,500." : "Add every event you'd like on the invitation."}</p>
        {events.map((ev, i) => (
          <div className="ev" key={i}>
            <div className="ev-top">
              <input className="ev-name" value={ev.name} onChange={(e) => setEv(i, "name", e.target.value)} placeholder="Event name — e.g. Haldi" />
              {events.length > 1 && (
                <button type="button" className="icon" onClick={() => setEvents((evs) => evs.filter((_, j) => j !== i))} aria-label="Remove event">
                  <Trash2 size={16} />
                </button>
              )}
            </div>
            <div className="row2">
              <label>Date<input value={ev.date} onChange={(e) => setEv(i, "date", e.target.value)} placeholder="e.g. Thu, 3 Dec 2026" /></label>
              <label>Time<input value={ev.time} onChange={(e) => setEv(i, "time", e.target.value)} placeholder="e.g. 10:45 AM" /></label>
            </div>
            <div className="row2">
              <label>Venue<input value={ev.venue} onChange={(e) => setEv(i, "venue", e.target.value)} placeholder="Venue name" /></label>
              <label>City<input value={ev.city} onChange={(e) => setEv(i, "city", e.target.value)} placeholder="City" /></label>
            </div>
          </div>
        ))}
        <button type="button" className="add" onClick={() => setEvents((evs) => [...evs, emptyEvent()])}>
          <Plus size={16} /> Add another event
        </button>
      </fieldset>

      {/* ----- look & feel ----- */}
      <fieldset>
        <legend>Colours you love</legend>
        <div className="chips">
          {PALETTES.map((p) => (
            <button type="button" key={p.name} className={`chip${palettes.includes(p.name) ? " on" : ""}`} onClick={() => toggle(palettes, setPalettes, p.name)}>
              {p.colors.length > 0 && (
                <span className="sw">{p.colors.map((c) => <i key={c} style={{ background: c }} />)}</span>
              )}
              {p.name}
            </button>
          ))}
        </div>
        <label style={{ marginTop: 12 }}>Something else?<input value={paletteOther} onChange={(e) => setPaletteOther(e.target.value)} placeholder="e.g. lilac and silver, or our wedding outfit colours" /></label>
      </fieldset>

      <fieldset>
        <legend>Design elements that attract you</legend>
        <div className="chips">
          {ELEMENTS.map((el) => (
            <button type="button" key={el} className={`chip${elements.includes(el) ? " on" : ""}`} onClick={() => toggle(elements, setElements, el)}>
              {el}
            </button>
          ))}
        </div>
        <p className="hint" style={{ marginTop: 10 }}>Have reference pictures? Send them to us on WhatsApp after this brief.</p>
      </fieldset>

      {/* ----- extras ----- */}
      <fieldset>
        <legend>Extras</legend>
        {isWebsite && (
          <label className="check">
            <input type="checkbox" checked={monogram || monogramIncluded} disabled={monogramIncluded} onChange={(e) => setMonogram(e.target.checked)} />
            <span>Custom monogram / couple logo {monogramIncluded ? "(included in Bespoke)" : "(+₹999)"}</span>
          </label>
        )}
        {(monogram || monogramIncluded) && isWebsite && (
          <label>Monogram letters<input value={monoLetters} onChange={(e) => setMonoLetters(e.target.value)} placeholder="e.g. S & S" /></label>
        )}
        <label className="check">
          <input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} />
          <span>Same-day rush delivery (+₹1,500)</span>
        </label>
        {plan === "classic" && (
          <label>WhatsApp number that should receive your guests&apos; RSVPs<input value={rsvpWa} onChange={(e) => setRsvpWa(e.target.value)} inputMode="tel" placeholder="Leave blank to use your number" /></label>
        )}
        <label>Anything else?<textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Family names to mention, dress code, a quote you love…" /></label>
      </fieldset>

      {/* ----- estimate + send ----- */}
      <div className="est">
        <div>
          <div className="est-k">Estimate</div>
          <div className="est-v">{inr(estimate.total)}</div>
          <div className="est-l">{estimate.lines.join(" + ")}</div>
        </div>
        <div className="est-n">30% advance to begin · balance before delivery</div>
      </div>

      {err && <div className="err">{err}</div>}
      <button type="submit" className="btn btn-primary send">
        Send brief on WhatsApp <Send size={16} />
      </button>

      <style>{`
        .brief fieldset{border:1px solid var(--line);border-radius:18px;background:var(--cream);padding:22px 20px;margin:0 0 18px}
        .brief legend{font-family:var(--font-caps);font-size:.78rem;letter-spacing:.18em;text-transform:uppercase;color:var(--maroon);padding:0 8px}
        .brief label{display:flex;flex-direction:column;gap:6px;font-family:var(--font-ui);font-size:.82rem;color:var(--ink-soft);margin-top:10px}
        .brief input:not([type=checkbox]),.brief select,.brief textarea{font:inherit;font-family:var(--font-serif);font-size:1.05rem;color:var(--ink);
          background:#fff;border:1px solid var(--line);border-radius:10px;padding:12px 14px;outline:none;width:100%}
        .brief input:focus,.brief select:focus,.brief textarea:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(184,147,80,.18)}
        .brief .row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
        .brief .hint{font-family:var(--font-ui);font-size:.8rem;color:var(--muted);margin:0}
        .plans{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
        .plan{all:unset;cursor:pointer;border:1px solid var(--line);border-radius:14px;background:#fff;padding:14px 12px;display:flex;flex-direction:column;gap:2px;text-align:left}
        .plan.on{border-color:var(--maroon);box-shadow:0 0 0 1px var(--maroon) inset;background:#fff8f3}
        .pl-name{font-family:var(--font-caps);font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:var(--maroon)}
        .pl-price{font-family:var(--font-display);font-size:1.35rem;color:var(--ink)}
        .pl-note{font-family:var(--font-ui);font-size:.72rem;color:var(--muted)}
        .ev{border-top:1px dashed var(--line);padding-top:14px;margin-top:14px}
        .ev:first-of-type{border-top:0;margin-top:6px;padding-top:0}
        .ev-top{display:flex;gap:8px;align-items:center}
        .ev-name{font-family:var(--font-display)!important}
        .icon{all:unset;cursor:pointer;color:var(--muted);padding:8px}
        .add{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;margin-top:14px;font-family:var(--font-ui);font-size:.85rem;color:var(--maroon)}
        .chips{display:flex;flex-wrap:wrap;gap:8px}
        .chip{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:999px;background:#fff;
          padding:8px 14px;font-family:var(--font-ui);font-size:.85rem;color:var(--ink-soft)}
        .chip.on{border-color:var(--maroon);color:var(--maroon);background:#fff3ee;box-shadow:0 0 0 1px var(--maroon) inset}
        .sw{display:inline-flex}.sw i{width:14px;height:14px;border-radius:50%;border:1px solid rgba(0,0,0,.12);margin-right:-4px}
        .brief .check{flex-direction:row;align-items:center;gap:10px;font-size:.92rem;color:var(--ink)}
        .brief .check input{width:18px;height:18px;accent-color:var(--maroon)}
        .est{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;background:var(--maroon);color:#f3e3cf;border-radius:18px;padding:20px 22px;margin:6px 0 14px}
        .est-k{font-family:var(--font-ui);font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold-2)}
        .est-v{font-family:var(--font-display);font-size:2.2rem;color:#fff}
        .est-l{font-family:var(--font-ui);font-size:.78rem;color:#e8d3bd}
        .est-n{font-family:var(--font-ui);font-size:.78rem;color:#e8d3bd}
        .err{color:#a0453a;font-family:var(--font-ui);font-size:.9rem;margin:0 0 10px;text-align:center}
        .send{width:100%;justify-content:center;padding:16px}
        @media (max-width:640px){.brief .row2{grid-template-columns:1fr}.plans{grid-template-columns:1fr 1fr}}
      `}</style>
    </form>
  );
}
