import records from '../content/smr-articles.json';

export const blogOrigin = 'https://www.gavinferns.com';
export type BlogArticle = {
  slug: string; title: string; seoTitle: string; description: string; excerpt: string;
  date: string; updated: string; canonical: string; html: string;
  tags: string[]; categories: string[]; images: {url: string; alt: string}[];
  smrReleaseFingerprint: string;
};
export function publishedArticles(): BlogArticle[] {
  const posts = records as BlogArticle[];
  if (posts.some(p => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug) || p.canonical !== `${blogOrigin}/blog/${p.slug}` || !/^smr-article:[A-Za-z0-9_-]+:\d+:[a-f0-9]{64}$/.test(p.smrReleaseFingerprint)))
    throw new Error('Invalid approved article collection.');
  if (new Set(posts.map(p => p.slug)).size !== posts.length) throw new Error('Duplicate article route.');
  return [...posts].sort((a,b) => b.date.localeCompare(a.date));
}
