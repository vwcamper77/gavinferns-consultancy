import {liveArticles} from '@/lib/live-blog';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { publishedArticles } from '@/lib/blog';

type Props = {params:Promise<{slug:string}>};
export const dynamic = 'force-dynamic';
export const dynamicParams = true;
export function generateStaticParams() { return publishedArticles().map(({slug}) => ({slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {slug}=await params, article=(await liveArticles()).find(a=>a.slug===slug);
  if(!article) notFound();
  return {title:article.seoTitle||article.title,description:article.description,alternates:{canonical:article.canonical},openGraph:{type:'article',title:article.title,description:article.description,url:article.canonical,publishedTime:article.date,modifiedTime:article.updated,images:article.images.map(image=>({url:image.url,alt:image.alt}))}};
}
export default async function ArticlePage({params}:Props) {
  const {slug}=await params, article=(await liveArticles()).find(a=>a.slug===slug);
  if(!article) notFound();
  const schema={'@context':'https://schema.org','@type':'Article',headline:article.title,description:article.description,url:article.canonical,datePublished:article.date,dateModified:article.updated,author:{'@type':'Person',name:'Gavin Ferns'}};
  return <section className="section"><article className="container blog-prose" data-smr-release={article.smrReleaseFingerprint}><Link href="/blog">← All articles</Link><p className="eyebrow">{article.categories[0]||'Business growth'} · {article.date}</p><h1>{article.title}</h1><p>{article.excerpt}</p>
    {article.images.map((image,index)=><figure key={index}><Image src={image.url} alt={image.alt} width={1200} height={675} unoptimized style={{width:'100%',height:'auto'}}/></figure>)}
    <div dangerouslySetInnerHTML={{__html:article.html}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
  </article></section>;
}
