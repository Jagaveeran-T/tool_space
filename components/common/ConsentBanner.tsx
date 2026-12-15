
'use client';

import { useEffect, useSyncExternalStore } from 'react';

import { Button } from '@/components/ui/button';

const STORAGE_KEY = 'toolspace-analytics-consent';

type ConsentChoice = 'granted' | 'denied' | 'unset' | 'hidden';

const listeners = new Set<() => void>();

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);

  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): ConsentChoice {
  try {
    return (window.localStorage.getItem(STORAGE_KEY) as ConsentChoice) ?? 'unset';
  } catch {
    return 'hidden';
  }
}

function getServerSnapshot(): ConsentChoice {
  return 'hidden';
}

function saveChoice(choice: 'granted' | 'denied') {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Consent choice will only last for this page view.
  }

  window.gtag?.('consent', 'update', {
    analytics_storage: choice,
  });

  listeners.forEach((callback) => callback());
}

export default function ConsentBanner() {
  const choice = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  // Reapply saved consent for returning visitors.
  useEffect(() => {
    if (choice === 'granted' || choice === 'denied') {
      window.gtag?.('consent', 'update', {
        analytics_storage: choice,
      });
    }
  }, [choice]);

  if (choice !== 'unset') {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      aria-describedby="cookie-notice-description"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background p-4 shadow-lg"
    >
      <div className="container-main flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p
          id="cookie-notice-description"
          className="text-sm text-muted-foreground"
        >
          We use cookies for anonymous traffic statistics so we can improve
          our tools. You can accept or decline analytics cookies.
          See our{' '}
          <a
            href="/privacy-policy"
            className="text-primary underline underline-offset-2"
          >
            Privacy Policy
          </a>.
        </p>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => saveChoice('denied')}
          >
            Decline
          </Button>

          <Button
            size="sm"
            onClick={() => saveChoice('granted')}
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
