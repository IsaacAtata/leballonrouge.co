import { c as createComponent, m as maybeRenderHead, a as addAttribute, r as renderTemplate, b as createAstro } from './astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import 'clsx';
/* empty css                         */

const $$Astro = createAstro();
const $$SecureImage = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$SecureImage;
  const {
    src,
    alt,
    width,
    height,
    class: className = "",
    sensitive = false
  } = Astro2.props;
  const { user } = Astro2.locals;
  const isAuthenticated = !!user;
  const imageSrc = !sensitive ? `/assets/images/${src}` : `/assets/images/${src}`;
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(`secure-image-wrapper ${className}`, "class")}${addAttribute({ width, height }, "style")} data-astro-cid-r3evfix2> <img${addAttribute(imageSrc, "src")}${addAttribute(alt, "alt")} loading="lazy" decoding="async"${addAttribute(!sensitive ? "public-image" : isAuthenticated ? "real-image" : "blurred-image", "class")} data-astro-cid-r3evfix2>  ${sensitive && !isAuthenticated && renderTemplate`<div class="lock-overlay" data-astro-cid-r3evfix2> <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-r3evfix2> <rect x="3" y="11" width="18" height="11" rx="2" ry="2" data-astro-cid-r3evfix2></rect> <path d="M7 11V7a5 5 0 0 1 10 0v4" data-astro-cid-r3evfix2></path> </svg> <span data-astro-cid-r3evfix2>Connectez-vous pour voir les photos</span> </div>`} </div> `;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/components/SecureImage.astro", void 0);

export { $$SecureImage as $ };
