"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en-IN">
      <body className="min-h-screen bg-[#FAF9F5] text-neutral-900 flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full bg-white border border-neutral-200 rounded-2xl p-6 text-center space-y-4 shadow-sm">
          <h2 className="text-xl font-bold text-neutral-900">Something went wrong</h2>
          <p className="text-sm text-neutral-600">
            We ran into an unexpected problem loading Nepali Tales. Our team has been notified.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="bg-[#D92121] hover:bg-[#b81b1b] text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-colors cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
