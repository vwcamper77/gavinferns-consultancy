import {liveArticles} from '@/lib/live-blog';
export const dynamic='force-dynamic';
import type { Metadata } from 'next';
import Link from 'next/link';
import { blogOrigin } from '@/lib/blog';

export const metadata: Metadata = {title:'Business growth blog',description:'Practical articles on business growth, consulting and coaching from Gavin Ferns.',alternates:{canonical:blogOrigin+'/blog'}};
export default async function BlogPage() {
  const articles = await liveArticles();
  return <section className="section"><div className="container"><p className="eyebrow">Gavin Ferns Consulting</p><h1>Business growth blog</h1><p>Practical thinking for clearer decisions and sustainable business growth.</p>
    {articles.length ? articles.map(article => <article className="blog-entry" key={article.slug}><p>{article.date}</p><h2><Link href={'/blog/'+article.slug}>{article.title}</Link></h2><p>{article.excerpt}</p><Link href={'/blog/'+article.slug}>Read article →</Link></article>) : <p className="blog-entry">New articles will appear here after they have been reviewed and approved.</p>}
  </div></section>;
}
