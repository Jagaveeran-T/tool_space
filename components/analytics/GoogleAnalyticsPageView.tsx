
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const STORAGE_KEY = 'toolspace-analytics-consent';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function GoogleAnalyticsPageView() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || !window.gtag) {
      return;
    }

    // Track only after the visitor accepts analytics cookies.
    try {
      const consent = localStorage.getItem(STORAGE_KEY);

      if (consent !== 'granted') {
        return;
      }
    } catch {
      return;
    }

    const pagePath = pathname + window.location.search;

    window.gtag('event', 'page_view', {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  return null;
}
