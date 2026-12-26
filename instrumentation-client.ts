import * as Sentry from "@sentry/nextjs";

const SENSITIVE_KEY_RE = /password|secret|token|authorization|cookie|otp|signature|key/i;

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  enabled: Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN),
  environment: process.env.NODE_ENV || "production",
  tracesSampleRate: 0.0,
  replaysSessionSampleRate: 0.0,
  replaysOnErrorSampleRate: 0.0,
  ignoreErrors: [
    /ResizeObserver loop/i,
    /Non-Error promise rejection captured/i,
    /Load failed/i,
    /Failed to fetch/i,
    /AbortError/i,
    /NetworkError/i,
    /ChunkLoadError/i,
  ],
  beforeSend(event) {
    if (event.request?.headers) {
      for (const h of Object.keys(event.request.headers)) {
        if (SENSITIVE_KEY_RE.test(h)) {
          event.request.headers[h] = "[REDACTED]";
        }
      }
    }
    return event;
  },
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
