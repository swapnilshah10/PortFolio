import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://personal.silentkillerop.me/', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
  ];
}
