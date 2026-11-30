import {publishedArticles, type BlogArticle} from './blog';
type RemoteArticle = {slug:string;title:string;seoTitle:string;seoDescription:string;excerpt:string;html:string;canonicalUrl:string;publishedAt:number;tags:string[];categories:string[];images:{url:string;alt:string}[]};
async function remoteArticles():Promise<RemoteArticle[]> {
 const r=await fetch('https://www.socialmediareminder.com/api/public-articles/gavin-ferns',{cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(r.status===404)return [];
 if(!r.ok)throw new Error('Article service unavailable');
 const data=await r.json();if(data.site!=='gavin-ferns'||!Array.isArray(data.articles))throw new Error('Invalid article service response');
 return data.articles;
}
export async function liveArticles():Promise<BlogArticle[]> {
 const legacy=publishedArticles(), remote=await remoteArticles();
 return [...remote.filter(a=>!legacy.some(b=>b.slug===a.slug)).map(a=>({...a,description:a.seoDescription||a.excerpt,date:new Date(a.publishedAt).toISOString(),updated:new Date(a.publishedAt).toISOString(),canonical:a.canonicalUrl,smrReleaseFingerprint:''})),...legacy];
}
