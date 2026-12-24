import type { MetadataRoute } from 'next';
import { WORK_MEDIA } from '@/content/site';
import { LOCALES } from '@/i18n/routing';
import { absoluteUrl, localizedPath } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...Object.keys(WORK_MEDIA).map((slug) => `/works/${slug}`)];

  // Google wants every language version as its own <url>, each listing all the
  // alternates including itself (and x-default). `priority` / `changefreq` are
  // ignored by Google, so they are left out.
  return paths.flatMap((path) => {
    const languages = {
      ru: absoluteUrl(localizedPath(path, 'ru')),
      en: absoluteUrl(localizedPath(path, 'en')),
      'x-default': absoluteUrl(localizedPath(path, 'ru')),
    };
    return LOCALES.map((locale) => ({
      url: absoluteUrl(localizedPath(path, locale)),
      alternates: { languages },
    }));
  });
}
