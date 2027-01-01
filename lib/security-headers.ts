const isDev = process.env.NODE_ENV === "development";

const analyticsScriptHosts = [
  "https://www.googletagmanager.com",
  "https://connect.facebook.net",
];

const analyticsConnectHosts = [
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://*.google-analytics.com",
  "https://analytics.google.com",
  "https://*.analytics.google.com",
  "https://www.google.com",
  "https://googleads.g.doubleclick.net",
  "https://stats.g.doubleclick.net",
  "https://www.googleadservices.com",
  "https://connect.facebook.net",
  "https://www.facebook.com",
];

const analyticsImageHosts = [
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://www.google.com",
  "https://googleads.g.doubleclick.net",
  "https://www.googleadservices.com",
  "https://www.facebook.com",
  "https://www.socialmediareminder.com",
];

const analyticsFrameHosts = [
  "https://www.googletagmanager.com",
  "https://td.doubleclick.net",
  "https://www.facebook.com",
];

const bookingFormHosts = [
  "https://calendly.com",
  "https://calendar.google.com",
  "https://calendar.app.google",
];

export const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${analyticsScriptHosts.join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${analyticsImageHosts.join(" ")}`,
  "font-src 'self'",
  `connect-src 'self' ${analyticsConnectHosts.join(" ")}`,
  `frame-src ${analyticsFrameHosts.join(" ")}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  `form-action 'self' ${bookingFormHosts.join(" ")}`,
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

export const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
