import { blogOrigin, publishedArticles, type BlogArticle } from "./blog";
import { websiteArticles } from "./business-explained";

type RemoteArticle = {
  slug: string; title: string; seoTitle: string; seoDescription: string; excerpt: string;
  html: string; canonicalUrl: string; publishedAt: number; tags: string[]; categories: string[];
  images: { url: string; alt: string }[];
};

async function remoteArticles(): Promise<RemoteArticle[]> {
  try {
    const response = await fetch("https://www.socialmediareminder.com/api/public-articles/gavin-ferns", {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return [];
    const feed = await response.json();
    if (feed.site !== "gavin-ferns" || !Array.isArray(feed.articles)) return [];
    return feed.articles.filter((article: RemoteArticle) =>
      typeof article.slug === "string" &&
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) &&
      article.canonicalUrl === `${blogOrigin}/blog/${article.slug}` &&
      Number.isFinite(article.publishedAt)
    );
  } catch {
    return [];
  }
}

export async function liveArticles(): Promise<BlogArticle[]> {
  const local = [...websiteArticles(), ...publishedArticles()];
  const knownSlugs = new Set(local.map(article => article.slug));
  for (const article of await remoteArticles()) {
    if (knownSlugs.has(article.slug)) continue;
    knownSlugs.add(article.slug);
    const date = new Date(article.publishedAt).toISOString();
    local.push({
      ...article, date, updated: date, description: article.seoDescription || article.excerpt,
      canonical: article.canonicalUrl, smrReleaseFingerprint: "",
    });
  }
  return local.sort((a, b) => b.date.localeCompare(a.date));
}
