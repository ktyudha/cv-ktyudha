const appEnv = import.meta.env;

/** APP */
export const APP_ENV = appEnv.VITE_APP_ENV ?? "local";
export const APP_URL = appEnv.VITE_APP_URL ?? "http://localhost:5173";
export const APP_NAME = appEnv.VITE_APP_NAME ?? "Kurniawan Try Yudha";

/** CONTACT */
export const CONTACT_EMAIL = appEnv.VITE_CONTACT_EMAIL;
/** Nomor WhatsApp format internasional tanpa tanda +, mis. 62812xxxxxxx */
export const CONTACT_WHATSAPP = appEnv.VITE_CONTACT_WHATSAPP;

/** LOGGING */
export const SENTRY_DSN = appEnv.VITE_SENTRY_DSN;

const config = {
  APP_ENV,
  APP_URL,
  APP_NAME,
  CONTACT_EMAIL,
  CONTACT_WHATSAPP,
  SENTRY_DSN,
};

export default config;
