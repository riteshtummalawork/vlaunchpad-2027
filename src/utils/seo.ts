import { useEffect } from 'react';
import { EVENT_CONFIG } from '@/data/event';
import { LINKS_CONFIG } from '@/data/links';

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  structuredData?: Record<string, unknown>;
}

export function usePageMeta({ title, description, path, structuredData }: PageMetaOptions): void {
  useEffect(() => {
    const fullTitle = path === '/' ? title : `${title} | ${EVENT_CONFIG.name}`;
    document.title = fullTitle;

    const setMeta = (selector: string, attrName: string, attrValue: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const canonicalUrl = `${LINKS_CONFIG.siteBaseUrl.replace(/\/$/, '')}${path === '/' ? '/' : path}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const ldId = 'vlaunchpad-jsonld';
    let script = document.getElementById(ldId) as HTMLScriptElement | null;
    if (structuredData) {
      if (!script) {
        script = document.createElement('script');
        script.id = ldId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, structuredData]);
}
