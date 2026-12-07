import { renderers } from './renderers.mjs';
import { s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_BRPlOEDL.mjs';
import { manifest } from './manifest_DS2HtM4U.mjs';
import { createExports } from '@astrojs/vercel/serverless/entrypoint';

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/404.astro.mjs');
const _page2 = () => import('./pages/accounts/dashboard.astro.mjs');
const _page3 = () => import('./pages/accounts/login.astro.mjs');
const _page4 = () => import('./pages/accounts/register.astro.mjs');
const _page5 = () => import('./pages/api/auth/callback.astro.mjs');
const _page6 = () => import('./pages/api/auth/register.astro.mjs');
const _page7 = () => import('./pages/api/auth/signin.astro.mjs');
const _page8 = () => import('./pages/api/auth/signout.astro.mjs');
const _page9 = () => import('./pages/api/image/_---path_.astro.mjs');
const _page10 = () => import('./pages/centres/brantford.astro.mjs');
const _page11 = () => import('./pages/centres/hamilton.astro.mjs');
const _page12 = () => import('./pages/centres.astro.mjs');
const _page13 = () => import('./pages/contact.astro.mjs');
const _page14 = () => import('./pages/en/centres/brantford.astro.mjs');
const _page15 = () => import('./pages/en/centres/hamilton.astro.mjs');
const _page16 = () => import('./pages/en/centres.astro.mjs');
const _page17 = () => import('./pages/en/espace-parents.astro.mjs');
const _page18 = () => import('./pages/en/gouvernance.astro.mjs');
const _page19 = () => import('./pages/en/inscription/brantford.astro.mjs');
const _page20 = () => import('./pages/en/inscription/hamilton.astro.mjs');
const _page21 = () => import('./pages/en/inscription.astro.mjs');
const _page22 = () => import('./pages/en/personnel.astro.mjs');
const _page23 = () => import('./pages/en/programmes.astro.mjs');
const _page24 = () => import('./pages/en/qui-sommes-nous.astro.mjs');
const _page25 = () => import('./pages/en.astro.mjs');
const _page26 = () => import('./pages/espace-parents.astro.mjs');
const _page27 = () => import('./pages/gouvernance.astro.mjs');
const _page28 = () => import('./pages/inscription/brantford.astro.mjs');
const _page29 = () => import('./pages/inscription/hamilton.astro.mjs');
const _page30 = () => import('./pages/inscription.astro.mjs');
const _page31 = () => import('./pages/personnel.astro.mjs');
const _page32 = () => import('./pages/programmes.astro.mjs');
const _page33 = () => import('./pages/qui-sommes-nous.astro.mjs');
const _page34 = () => import('./pages/index.astro.mjs');

const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/404.astro", _page1],
    ["src/pages/accounts/dashboard.astro", _page2],
    ["src/pages/accounts/login.astro", _page3],
    ["src/pages/accounts/register.astro", _page4],
    ["src/pages/api/auth/callback.ts", _page5],
    ["src/pages/api/auth/register.ts", _page6],
    ["src/pages/api/auth/signin.ts", _page7],
    ["src/pages/api/auth/signout.ts", _page8],
    ["src/pages/api/image/[...path].ts", _page9],
    ["src/pages/centres/brantford/index.astro", _page10],
    ["src/pages/centres/hamilton/index.astro", _page11],
    ["src/pages/centres/index.astro", _page12],
    ["src/pages/contact/index.astro", _page13],
    ["src/pages/en/centres/brantford/index.astro", _page14],
    ["src/pages/en/centres/hamilton/index.astro", _page15],
    ["src/pages/en/centres/index.astro", _page16],
    ["src/pages/en/espace-parents/index.astro", _page17],
    ["src/pages/en/gouvernance/index.astro", _page18],
    ["src/pages/en/inscription/brantford/index.astro", _page19],
    ["src/pages/en/inscription/hamilton/index.astro", _page20],
    ["src/pages/en/inscription/index.astro", _page21],
    ["src/pages/en/personnel/index.astro", _page22],
    ["src/pages/en/programmes/index.astro", _page23],
    ["src/pages/en/qui-sommes-nous/index.astro", _page24],
    ["src/pages/en/index.astro", _page25],
    ["src/pages/espace-parents/index.astro", _page26],
    ["src/pages/gouvernance/index.astro", _page27],
    ["src/pages/inscription/brantford/index.astro", _page28],
    ["src/pages/inscription/hamilton/index.astro", _page29],
    ["src/pages/inscription/index.astro", _page30],
    ["src/pages/personnel/index.astro", _page31],
    ["src/pages/programmes/index.astro", _page32],
    ["src/pages/qui-sommes-nous/index.astro", _page33],
    ["src/pages/index.astro", _page34]
]);
const serverIslandMap = new Map();
const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    middleware: () => import('./_astro-internal_middleware.mjs')
});
const _args = {
    "middlewareSecret": "b2c99b4d-ec7e-41aa-bbb3-d04794812b1c",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (_start in serverEntrypointModule) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { __astrojsSsrVirtualEntry as default, pageMap };
