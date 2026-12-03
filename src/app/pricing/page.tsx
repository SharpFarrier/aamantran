import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { TIERS, PLAN_MATRIX, PROCESS, INVITATION, ADDONS, SITE, waLink } from "@/lib/site";
import InnerHero from "@/components/InnerHero";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Wedding RSVP websites with an animated invitation — Classic ₹6,999, Signature ₹9,999, Bespoke ₹15,999. Animated invitations on their own from ₹2,999.",
};

export default function PricingPage() {
  return (
    <>
      <InnerHero
        eyebrow="Pricing"
        title="Simple, honest pricing"
        subtitle="Every plan includes your RSVP website and an animated invitation. Choose how you'd like to receive your RSVPs — and how much magic you want."
      />

      {/* ---------- PLANS ---------- */}
      <section style={{ padding: "56px 0 24px" }}>
        <div className="container">
          <div className="price-grid">
            {TIERS.map((t) => (
              <div key={t.id} className={`price-card${t.highlight ? " hl" : ""}`}>
                {t.highlight && <span className="pop">Most popular</span>}
                <div className="p-name">{t.name}</div>
                <div className="p-price">{t.price}</div>
                <div className="p-note">{t.note}</div>
                <ul>
                  {t.features.map((f) => (
                    <li key={f}>
                      <Check size={18} className="tick" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className="btn p-btn"
                  href={waLink(`Hi Aamantran! I'm interested in the ${t.name} plan (${t.price}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Choose {t.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- COMPARE ---------- */}
      <section style={{ padding: "48px 0 24px" }}>
        <div className="container">
          <div style={sectionHead}>
            <div className="eyebrow">Compare plans</div>
            <h2 style={sectionTitle}>What&apos;s included</h2>
          </div>
          <div className="cmp-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th />
                  {TIERS.map((t) => (
                    <th key={t.id} className={t.highlight ? "hl" : undefined}>
                      <span className="cmp-name">{t.name}</span>
                      <span className="cmp-price">{t.price}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLAN_MATRIX.map((row) => (
                  <tr key={row.label}>
                    <td className="cmp-label">{row.label}</td>
                    {row.values.map((v, i) => (
                      <td key={i} className={`${TIERS[i].highlight ? "hl" : ""} ${v === "✓" ? "yes" : v === "—" ? "no" : "txt"}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section id="process" style={{ padding: "56px 0 24px" }}>
        <div className="container">
          <div style={sectionHead}>
            <div className="eyebrow">What happens next</div>
            <h2 style={sectionTitle}>From hello to a link your guests love</h2>
          </div>
          <ol className="steps">
            {PROCESS.map((s, i) => (
              <li key={s.head}>
                <span className="num">{i + 1}</span>
                <div>
                  <div className="s-head">{s.head}</div>
                  <div className="s-body">{s.body}</div>
                </div>
              </li>
            ))}
          </ol>
          <div style={{ textAlign: "center", marginTop: 28, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link className="btn btn-primary" href="/brief">
              Fill the wedding brief <ArrowRight size={16} />
            </Link>
            <a className="btn btn-ghost" href={waLink(SITE.enquiryMessage)} target="_blank" rel="noopener noreferrer">
              Ask us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ---------- INVITATION ONLY + ADD-ONS ---------- */}
      <section style={{ padding: "56px 0 24px" }}>
        <div className="container">
          <div style={sectionHead}>
            <div className="eyebrow">Just the invitation</div>
            <h2 style={sectionTitle}>Only need something to broadcast?</h2>
          </div>
          <div className="invite-card">
            <div>
              <div className="p-name" style={{ color: "var(--maroon)" }}>{INVITATION.name}</div>
              <p style={{ color: "var(--ink-soft)", margin: "8px 0 0", maxWidth: 520 }}>{INVITATION.note}</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", color: "var(--ink)" }}>{INVITATION.price}</div>
              <a className="btn btn-primary" href={waLink(`Hi Aamantran! I'm interested in the ${INVITATION.name} (${INVITATION.price}).`)} target="_blank" rel="noopener noreferrer">
                Enquire
              </a>
            </div>
          </div>

          <div style={{ ...sectionHead, marginTop: 64 }}>
            <div className="eyebrow">Add-ons</div>
            <h2 style={sectionTitle}>Make it yours</h2>
          </div>
          <div className="addon-list">
            {ADDONS.map((a) => (
              <div key={a.name} className="addon-row">
                <span>{a.name}</span>
                <span style={{ fontFamily: "var(--font-display)", color: "var(--maroon)", fontSize: "1.2rem" }}>{a.price}</span>
              </div>
            ))}
          </div>

          <p style={{ textAlign: "center", color: "var(--muted)", fontSize: "0.95rem", marginTop: 28 }}>
            A {SITE.legal.advancePercent}% advance begins work; the balance is due before delivery. Questions? See the{" "}
            <Link href="/faq" style={{ color: "var(--maroon)" }}>FAQ</Link> or message us on WhatsApp.
          </p>
        </div>
      </section>

      <style>{`
        .price-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; align-items: stretch; }
        .price-card { display: flex; flex-direction: column; border-radius: 20px; padding: 30px 26px; background: var(--cream);
          color: var(--ink); border: 1px solid var(--line); box-shadow: 0 18px 44px -32px rgba(110,28,43,.3); position: relative; }
        .price-card.hl { background: var(--maroon); color: #f3e3cf; border-color: var(--maroon); box-shadow: 0 30px 60px -30px rgba(110,28,43,.6); }
        .pop { position: absolute; top: 18px; right: 18px; font-family: var(--font-ui); font-size: .62rem; letter-spacing: .18em;
          text-transform: uppercase; color: #3a2a24; background: var(--gold); padding: 4px 10px; border-radius: 999px; }
        .p-name { font-family: var(--font-caps); font-size: .82rem; letter-spacing: .18em; text-transform: uppercase; color: var(--maroon); }
        .hl .p-name { color: var(--gold-2); }
        .p-price { font-family: var(--font-display); font-size: 2.6rem; margin: 10px 0 2px; color: var(--ink); }
        .hl .p-price { color: #fff; }
        .p-note { font-family: var(--font-ui); font-size: .86rem; color: var(--muted); margin-bottom: 20px; }
        .hl .p-note { color: #e8d3bd; }
        .price-card ul { list-style: none; margin: 0 0 24px; padding: 0; display: flex; flex-direction: column; gap: 11px; flex: 1; }
        .price-card li { display: flex; gap: 10px; align-items: flex-start; font-size: 1rem; color: var(--ink-soft); }
        .hl li { color: #f0dcc6; }
        .price-card .tick { flex: none; margin-top: 3px; color: var(--gold); }
        .hl .tick { color: var(--gold-2); }
        .p-btn { justify-content: center; background: var(--maroon); color: #fff; }
        .hl .p-btn { background: var(--gold); color: #3a2a24; }

        .cmp-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; border: 1px solid var(--line); border-radius: 20px; background: var(--cream); }
        .cmp { width: 100%; border-collapse: collapse; min-width: 560px; font-size: 1rem; }
        .cmp th, .cmp td { padding: 14px 14px; text-align: center; border-bottom: 1px solid var(--line); }
        .cmp tr:last-child td { border-bottom: 0; }
        .cmp th { vertical-align: bottom; }
        .cmp-name { display: block; font-family: var(--font-caps); font-size: .78rem; letter-spacing: .16em; text-transform: uppercase; color: var(--maroon); }
        .cmp-price { display: block; font-family: var(--font-display); font-size: 1.3rem; color: var(--ink); margin-top: 2px; }
        .cmp .cmp-label { text-align: left; color: var(--ink-soft); }
        .cmp .hl { background: rgba(184,147,80,.10); }
        .cmp .yes { color: var(--maroon); font-size: 1.15rem; }
        .cmp .no { color: var(--muted); }
        .cmp .txt { font-family: var(--font-ui); font-size: .82rem; color: var(--ink); }
        .cmp td:first-child, .cmp th:first-child { position: sticky; left: 0; background: var(--cream); z-index: 1; min-width: 170px; }

        .steps { list-style: none; padding: 0; margin: 0 auto; max-width: 640px; display: flex; flex-direction: column; gap: 4px; }
        .steps li { display: flex; gap: 16px; align-items: flex-start; padding: 14px 0; position: relative; }
        .steps li:not(:last-child)::after { content: ""; position: absolute; left: 17px; top: 52px; bottom: -6px; width: 1px; background: var(--line); }
        .num { flex: none; width: 36px; height: 36px; border-radius: 50%; background: var(--cream); border: 1px solid var(--gold);
          color: var(--maroon); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 1.1rem; }
        .s-head { font-family: var(--font-display); font-size: 1.25rem; color: var(--ink); }
        .s-body { color: var(--ink-soft); font-size: 1rem; margin-top: 2px; }

        .invite-card { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap;
          background: var(--cream); border: 1px solid var(--line); border-radius: 20px; padding: 28px 26px;
          box-shadow: 0 18px 44px -32px rgba(110,28,43,.3); }
        .addon-list { max-width: 620px; margin: 0 auto; background: var(--cream); border: 1px solid var(--line); border-radius: 20px; padding: 8px 24px; }
        .addon-row { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--line); color: var(--ink-soft); font-size: 1.05rem; }
        .addon-row:last-child { border-bottom: 0; }
        @media (max-width: 860px) { .price-grid { grid-template-columns: 1fr; max-width: 440px; margin: 0 auto; } }
        @media (max-width: 600px) {
          .cmp { min-width: 0; font-size: .86rem; }
          .cmp th, .cmp td { padding: 11px 5px; }
          .cmp td:first-child, .cmp th:first-child { min-width: 0; width: 38%; padding-left: 12px; }
          .cmp-name { font-size: .6rem; letter-spacing: .1em; }
          .cmp-price { font-size: .98rem; }
          .cmp .txt { font-size: .7rem; }
        }
      `}</style>
    </>
  );
}

const sectionHead: React.CSSProperties = { textAlign: "center", marginBottom: 28 };
const sectionTitle: React.CSSProperties = { fontSize: "clamp(1.5rem, 4vw, 2.1rem)", color: "var(--ink)", marginTop: 8 };
