import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { businessExplained, getBrief } from "@/lib/business-explained";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return businessExplained.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const offer = getBrief((await params).slug)?.offer;
  if (!offer) notFound();
  return { title: offer.title, description: offer.summary, robots: { index: false, follow: true } };
}

export default async function BlogResourcePage({ params }: Props) {
  const brief = getBrief((await params).slug);
  if (!brief) notFound();
  return <section className="section container reading blog-resource">
    <Link className="text-link" href={"/blog/" + brief.slug}>← Read the article</Link>
    <p className="eyebrow">Business Explained</p>
    <h1>{brief.offer.title}</h1>
    <p>{brief.offer.summary}</p>
    <p className="fine-print">Use your browser’s print menu to save a PDF or print a working copy.</p>
    <ol>{brief.offer.steps.map(step => <li key={step.title}>
      <h2>{step.title}</h2>
      <p>{step.detail}</p>
      <div className="blog-resource-notes" aria-hidden="true" />
    </li>)}</ol>
    <Link className="button" href="/contact">{brief.action}</Link>
  </section>;
}
