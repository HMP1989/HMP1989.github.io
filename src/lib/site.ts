/**
 * Public site URL used for canonical links, hreflang and Open Graph.
 * On Vercel the production domain is picked up automatically.
 */
// TODO: replace the fallback with the final custom domain once it exists.
export const siteUrl = (() => {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
})();
