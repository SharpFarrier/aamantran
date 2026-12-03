import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DESIGNS, SITE } from "@/lib/site";
import DemoViewer from "@/components/DemoViewer";

export function generateStaticParams() {
  return DESIGNS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = DESIGNS.find((x) => x.slug === slug);
  if (!d) return {};
  return {
    title: `${d.name} — live demo`,
    description: `Try the ${d.name} digital wedding invitation live: open it, scratch the save-the-date and send a test RSVP. ${d.note}.`,
    alternates: { canonical: `${SITE.url}/demo/${d.slug}` },
  };
}

export default async function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const design = DESIGNS.find((d) => d.slug === slug);
  if (!design) notFound();
  return <DemoViewer design={design} />;
}
