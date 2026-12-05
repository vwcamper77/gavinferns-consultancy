import type { Metadata } from "next";
import Link from "next/link";
import BlogOffer from "@/components/blog-offer";
import { blogOrigin } from "@/lib/blog";
import { blogListOffer } from "@/lib/business-explained";
import { liveArticles } from "@/lib/live-blog";
import { blogSignupEnabled } from "@/lib/sales-config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Business growth blog",
  description: "Practical articles on business growth, consulting and coaching from Gavin Ferns.",
  alternates: { canonical: blogOrigin + "/blog" },
};

export default async function BlogPage() {
  const articles = await liveArticles();
  return <section className="section">
    <div className="container">
      <p className="eyebrow">Gavin Ferns Consulting</p>
      <h1>Business Explained</h1>
      <p>Practical articles on profitability, management reporting and putting AI to work.</p>
      <div className="blog-grid">
        {articles.map(article => <article className="blog-entry" key={article.slug}>
          <p className="eyebrow">{article.categories[0] || "Business growth"}</p>
          <h2><Link href={"/blog/" + article.slug}>{article.title}</Link></h2>
          <p>{article.excerpt}</p>
          <Link className="text-link" href={"/blog/" + article.slug}>Read article <span aria-hidden="true">→</span></Link>
        </article>)}
      </div>
      <BlogOffer source={blogListOffer.slug} resource={blogListOffer.resource} title={blogListOffer.title}
        summary={blogListOffer.summary} button={blogListOffer.button} exit="" signup={blogSignupEnabled} />
    </div>
  </section>;
}
