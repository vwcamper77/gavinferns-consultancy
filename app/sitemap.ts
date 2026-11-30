import {liveArticles} from '@/lib/live-blog';
export const dynamic='force-dynamic';
import type { MetadataRoute } from "next";
import { campaigns } from "@/lib/campaigns";
import { canIndex, caseStudyPaths, routes, site } from "@/lib/site";
import { blogOrigin } from '@/lib/blog';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return canIndex ? [...["", ...routes, ...caseStudyPaths, ...Object.entries(campaigns).filter(([, campaign]) => campaign.active).map(([key]) => `campaign/${key}`)].map((route) => ({ url: route ? `${site.url}/${route}` : site.url })), {url:blogOrigin+'/blog'}, ...(await liveArticles()).map(article=>({url:article.canonical,lastModified:new Date(article.updated)}))] : [];
}
