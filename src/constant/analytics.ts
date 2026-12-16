import * as Sentry from "@sentry/react";
import config from "./config";

let sentryInited = false;

export function initAnalytics() {
  if (sentryInited) return;
  sentryInited = true;

  /** SENTRY */
  Sentry.init({
    dsn: config.SENTRY_DSN,
    environment: config.APP_ENV,
    integrations: [Sentry.browserTracingIntegration()],
    enableLogs: true,
    sendDefaultPii: true,
    tracesSampleRate: 1.0,
    tracePropagationTargets: ["localhost"],
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
  });
}
