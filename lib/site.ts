export const SITE_NAME = "Historia del Arte";
export const SITE_DESC =
  "Línea de tiempo interactiva de la historia del arte: 30 corrientes principales y 47 derivadas, del arte rupestre al arte con IA.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
