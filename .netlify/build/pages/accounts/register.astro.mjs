import { c as createComponent, d as renderComponent, r as renderTemplate, b as createAstro, m as maybeRenderHead } from '../../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_CSaGariX.mjs';
/* empty css                                       */
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$Register = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Register;
  const { user } = Astro2.locals;
  if (user) {
    return Astro2.redirect("/accounts/dashboard");
  }
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Inscription - Le Ballon Rouge", "data-astro-cid-3uabcwew": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="auth-page" data-astro-cid-3uabcwew> <div class="auth-container" data-astro-cid-3uabcwew> <div class="auth-card" data-astro-cid-3uabcwew> <img src="/assets/images/LBR_logo_001.png" alt="Le Ballon Rouge" class="auth-logo" data-astro-cid-3uabcwew> <h1 data-astro-cid-3uabcwew>Inscription</h1> <p class="auth-subtitle" data-astro-cid-3uabcwew>Créez votre compte parent/staff</p> <!-- Success Message Container --> <div id="success-message" class="auth-success" style="display: none;" data-astro-cid-3uabcwew>
✅ Inscription réussie ! Vérifiez votre courriel pour confirmer votre compte.
</div> <!-- Error Message Container --> <div id="error-message" class="auth-error" style="display: none;" data-astro-cid-3uabcwew></div> <form id="register-form" class="auth-form" novalidate data-astro-cid-3uabcwew> <div class="form-group" data-astro-cid-3uabcwew> <label for="email" data-astro-cid-3uabcwew>Courriel</label> <input type="email" id="email" name="email" required placeholder="votre@courriel.com" autocomplete="email" data-astro-cid-3uabcwew> <span class="field-error" id="email-error" data-astro-cid-3uabcwew></span> </div> <div class="form-group" data-astro-cid-3uabcwew> <label for="password" data-astro-cid-3uabcwew>Mot de passe</label> <div class="password-wrapper" data-astro-cid-3uabcwew> <input type="password" id="password" name="password" required placeholder="Minimum 8 caractères" autocomplete="new-password" minlength="8" data-astro-cid-3uabcwew> <button type="button" class="toggle-password" aria-label="Afficher le mot de passe" data-astro-cid-3uabcwew> <!-- Eye Icon SVG --> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3uabcwew><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" data-astro-cid-3uabcwew></path><circle cx="12" cy="12" r="3" data-astro-cid-3uabcwew></circle></svg> </button> </div> <span class="field-error" id="password-error" data-astro-cid-3uabcwew></span> </div> <div class="form-group" data-astro-cid-3uabcwew> <label for="confirmPassword" data-astro-cid-3uabcwew>Confirmer le mot de passe</label> <div class="password-wrapper" data-astro-cid-3uabcwew> <input type="password" id="confirmPassword" name="confirmPassword" required placeholder="Retapez le mot de passe" autocomplete="new-password" minlength="8" data-astro-cid-3uabcwew> <button type="button" class="toggle-password" aria-label="Afficher le mot de passe" data-astro-cid-3uabcwew> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3uabcwew><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" data-astro-cid-3uabcwew></path><circle cx="12" cy="12" r="3" data-astro-cid-3uabcwew></circle></svg> </button> </div> <span class="field-error" id="confirmPassword-error" data-astro-cid-3uabcwew></span> </div> <button type="submit" id="submit-btn" class="btn-auth" data-astro-cid-3uabcwew>S'inscrire</button> </form> <p class="auth-footer" data-astro-cid-3uabcwew>
Déjà un compte ? <a href="/accounts/login" data-astro-cid-3uabcwew>Se connecter</a> </p> </div> </div> </section> ` })}  `;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/accounts/register.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/accounts/register.astro";
const $$url = "/accounts/register";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Register,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
