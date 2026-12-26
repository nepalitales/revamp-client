"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function SegmentError({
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
    <div className="min-h-[50vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white border border-neutral-200 rounded-2xl p-6 text-center space-y-4 shadow-xs">
        <h2 className="text-lg font-bold text-neutral-900">Unable to load this section</h2>
        <p className="text-sm text-neutral-600">
          Please refresh or try again in a moment.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="bg-[#D92121] hover:bg-[#b81b1b] text-white font-semibold px-5 py-2 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer"
        >
          Retry
        </button>
      </div>
    </div>
  );
}
