import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import BriefForm from "@/components/BriefForm";

export const metadata: Metadata = {
  title: "Wedding brief",
  description: "Tell us about your wedding in two minutes — names, events, venues, colours and the design you love.",
};

export default function BriefPage() {
  return (
    <>
      <InnerHero
        eyebrow="Wedding brief"
        title="Tell us about your day"
        subtitle="Two minutes, and we have everything we need to start. Your brief opens in WhatsApp so you can send it straight to us."
      />
      <section style={{ padding: "40px 0 24px" }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <BriefForm />
        </div>
      </section>
    </>
  );
}
