import {liveArticles} from '@/lib/live-blog';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { publishedArticles } from '@/lib/blog';
import { businessExplained, getBrief } from '@/lib/business-explained';
import { blogSignupEnabled } from '@/lib/sales-config';
import BlogOffer from '@/components/blog-offer';

type Props = {params:Promise<{slug:string}>};
export const dynamic = 'force-dynamic';
export const dynamicParams = true;
export function generateStaticParams() { return [...new Set([...businessExplained, ...publishedArticles()].map(({slug}) => slug))].map(slug => ({slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {slug}=await params, article=(await liveArticles()).find(a=>a.slug===slug);
  if(!article) notFound();
  return {title:article.seoTitle||article.title,description:article.description,alternates:{canonical:article.canonical},openGraph:{type:'article',title:article.title,description:article.description,url:article.canonical,publishedTime:article.date,modifiedTime:article.updated,images:article.images.map(image=>({url:image.url,alt:image.alt}))}};
}
export default async function ArticlePage({params}:Props) {
  const {slug}=await params, article=(await liveArticles()).find(a=>a.slug===slug);
  if(!article) notFound();
  const brief = getBrief(slug);
  const schema={'@context':'https://schema.org','@type':'Article',headline:article.title,description:article.description,url:article.canonical,datePublished:article.date,dateModified:article.updated,author:{'@type':'Person',name:'Gavin Ferns'}};
  return <section className="section"><article className="container blog-prose" data-smr-release={article.smrReleaseFingerprint}><Link href="/blog">← All articles</Link><p className="eyebrow">{article.categories[0]||'Business growth'}{!brief && <> · {article.date.slice(0, 10)}</>}</p><h1>{article.title}</h1><p>{article.excerpt}</p>
    {article.images.map((image,index)=><figure key={index}><Image src={image.url} alt={image.alt} width={1200} height={675} unoptimized style={{width:'100%',height:'auto'}}/></figure>)}
    <div dangerouslySetInnerHTML={{__html:article.html}}/>
    {brief && <>
      <section className="blog-cta" aria-labelledby="article-cta">
        <h2 id="article-cta">{brief.action}</h2>
        <p>{brief.actionDetail}</p>
        <Link className="button" href="/contact">Start your discovery brief</Link>
      </section>
      <BlogOffer source={slug} resource={slug} title={brief.offer.title} summary={brief.offer.summary}
        button={brief.offer.button} exit={brief.offer.exit} signup={blogSignupEnabled} />
      <nav className="blog-related" aria-label="Related articles">
        <h2>Keep reading</h2>
        <ul>{businessExplained.filter(item => item.slug !== slug).map(item =>
          <li key={item.slug}><Link href={"/blog/" + item.slug}>{item.title}</Link></li>
        )}</ul>
      </nav>
    </>}
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
  </article></section>;
}
