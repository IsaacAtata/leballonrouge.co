import { createClient } from '@supabase/supabase-js';
import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
export { renderers } from '../../../renderers.mjs';

const __dirname$1 = fileURLToPath(new URL(".", import.meta.url));
const IMAGES_DIR = resolve(__dirname$1, "../../../public/assets/images");
const GET = async ({ params, cookies }) => {
  const accessToken = cookies.get("sb-access-token");
  const refreshToken = cookies.get("sb-refresh-token");
  if (!accessToken || !refreshToken) {
    return new Response(null, { status: 401 });
  }
  const supabase = createClient(
    "https://wzfjjpnqgvezkvcmzcrw.supabase.co",
    "sb_publishable_uzZfl6to1vwWV8o-XuyYIA_NU43dECR"
  );
  const { data: { user }, error } = await supabase.auth.getUser(accessToken.value);
  if (error || !user) {
    return new Response(null, { status: 401 });
  }
  const requestedPath = params.path;
  if (!requestedPath || requestedPath.includes("..") || requestedPath.startsWith("/")) {
    return new Response("Forbidden", { status: 403 });
  }
  const fullPath = resolve(IMAGES_DIR, decodeURIComponent(requestedPath));
  if (!fullPath.startsWith(IMAGES_DIR)) {
    return new Response("Forbidden", { status: 403 });
  }
  if (!existsSync(fullPath)) {
    return new Response("Image Not Found", { status: 404 });
  }
  try {
    const buffer = readFileSync(fullPath);
    const ext = fullPath.split(".").pop()?.toLowerCase();
    const mimeTypes = {
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      png: "image/png",
      webp: "image/webp",
      gif: "image/gif",
      svg: "image/svg+xml"
    };
    return new Response(buffer, {
      headers: {
        "Content-Type": mimeTypes[ext || "jpg"] || "image/jpeg",
        "Cache-Control": "private, max-age=3600, no-store",
        // Private cache only!
        "X-Content-Type-Options": "nosniff",
        // Prevent MIME sniffing
        "X-Frame-Options": "DENY"
        // Prevent clickjacking
      }
    });
  } catch (e) {
    console.error(`[Image Proxy Error] Failed to serve ${requestedPath}:`, e);
    return new Response("Internal Server Error", { status: 500 });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
