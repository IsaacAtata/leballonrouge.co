import { c as createComponent, d as renderComponent, r as renderTemplate, b as createAstro, m as maybeRenderHead } from '../../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_CSaGariX.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$Login = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Login;
  const { user } = Astro2.locals;
  if (user) {
    return Astro2.redirect("/accounts/dashboard");
  }
  const searchParams = new URL(Astro2.request.url).searchParams;
  const registered = searchParams.get("registered");
  const errorMsg = searchParams.get("error");
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Connexion - Le Ballon Rouge", "data-astro-cid-ig42vfuw": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="auth-page" data-astro-cid-ig42vfuw> <div class="auth-container" data-astro-cid-ig42vfuw> <div class="auth-card" data-astro-cid-ig42vfuw> <img src="/assets/images/LBR_logo_001.png" alt="Le Ballon Rouge" class="auth-logo" data-astro-cid-ig42vfuw> <h1 data-astro-cid-ig42vfuw>Connexion</h1> <p class="auth-subtitle" data-astro-cid-ig42vfuw>Accédez à votre espace personnel</p> ${registered && renderTemplate`<div class="auth-success" data-astro-cid-ig42vfuw>
Inscription réussie ! Vérifiez votre courriel pour confirmer votre compte.
</div>`} ${errorMsg && renderTemplate`<div class="auth-error" data-astro-cid-ig42vfuw>${decodeURIComponent(errorMsg)}</div>`} <form action="/api/auth/signin" method="POST" class="auth-form" data-astro-cid-ig42vfuw> <div class="form-group" data-astro-cid-ig42vfuw> <label for="email" data-astro-cid-ig42vfuw>Courriel</label> <input type="email" id="email" name="email" required placeholder="votre@courriel.com" autocomplete="email" data-astro-cid-ig42vfuw> </div> <div class="form-group" data-astro-cid-ig42vfuw> <label for="password" data-astro-cid-ig42vfuw>Mot de passe</label> <input type="password" id="password" name="password" required placeholder="••••••••" autocomplete="current-password" minlength="8" data-astro-cid-ig42vfuw> </div> <button type="submit" class="btn-auth" data-astro-cid-ig42vfuw>Se connecter</button> </form> <p class="auth-footer" data-astro-cid-ig42vfuw>
Pas encore de compte ? <a href="/accounts/register" data-astro-cid-ig42vfuw>S'inscrire</a> </p> </div> </div> </section> ` })} `;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/accounts/login.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/accounts/login.astro";
const $$url = "/accounts/login";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Login,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
