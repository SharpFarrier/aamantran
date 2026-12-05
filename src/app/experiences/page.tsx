import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXPERIENCE_INCLUDES, SITE, waLink } from "@/lib/site";
import ExperienceGallery from "@/components/ExperienceGallery";

// Test page: kept out of search and the menu until more experiences are render-ready.
export const metadata: Metadata = {
  title: "Experiences — interactive wedding invitations",
  description: "Interactive wedding invitations your guests open with a touch: light a lantern and watch the sky fill. Available on every Aamantran plan.",
  alternates: { canonical: `${SITE.url}/experiences` },
  robots: { index: false, follow: false },
};

export default function ExperiencesPage() {
  return (
    <>
      <section style={{ background: "radial-gradient(120% 80% at 50% 0%, var(--cream), var(--paper) 60%)", borderBottom: "1px solid var(--line)" }}>
        <div className="container" style={{ padding: "56px 20px 40px", textAlign: "center" }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Interactive invitations</div>
          <h1 style={{ fontSize: "clamp(2rem, 6vw, 3rem)", color: "var(--ink)", maxWidth: 640, margin: "0 auto" }}>
            Invitations your guests open with their own hands
          </h1>
          <p style={{ maxWidth: 560, margin: "14px auto 0", color: "var(--ink-soft)", fontSize: "1.12rem" }}>
            Each one opens with a touch, then carries your events, venue and RSVP.
          </p>
          <div className="xp-pill">
            Same plans as every design: Classic, Signature or Bespoke · <Link href="/pricing">See pricing</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: "44px 0 64px" }}>
        <div className="container">
          <ExperienceGallery />
        </div>
      </section>

      <section style={{ background: "var(--cream)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "48px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(1.6rem, 4.5vw, 2rem)", textAlign: "center" }}>Every experience includes</h2>
          <ul className="xp-inc">
            {EXPERIENCE_INCLUDES.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
      </section>

      <section style={{ padding: "52px 0 64px", textAlign: "center" }}>
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 8 }}>Like what you see?</div>
          <h2 style={{ fontSize: "clamp(1.6rem, 4.5vw, 2rem)" }}>Tell us your date and we&apos;ll make it yours</h2>
          <a className="btn btn-primary" style={{ marginTop: 20 }} href={waLink("Hi Aamantran! I'd love an interactive invitation for our wedding.")} target="_blank" rel="noopener noreferrer">
            Enquire on WhatsApp <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <style>{`
        .xp-pill{display:inline-flex;flex-wrap:wrap;justify-content:center;gap:4px 6px;margin-top:18px;font-family:var(--font-ui);font-size:.8rem;color:var(--ink);
          background:#fff;border:1px solid var(--line);padding:8px 14px;border-radius:999px;max-width:100%}
        .xp-pill a{color:var(--maroon);border-bottom:1px solid var(--gold)}
        .xp-inc{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 28px;max-width:880px;margin:24px auto 0;
          font-family:var(--font-ui);font-size:.95rem;color:var(--ink-soft)}
        .xp-inc li::before{content:"✦  ";color:var(--gold)}
        @media (max-width:760px){.xp-inc{grid-template-columns:minmax(0,1fr);max-width:360px}.xp-pill{border-radius:16px}}
      `}</style>
    </>
  );
}
