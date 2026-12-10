/**
 * Public URL of the site, used for canonical URLs, sitemap and social images.
 * Set NEXT_PUBLIC_SITE_URL once the custom domain is live; on Vercel the
 * production domain is picked up automatically.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
