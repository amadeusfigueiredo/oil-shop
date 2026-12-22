# Storefront implementation status

Reference: [PR 36](https://github.com/amadeusfigueiredo/oil-shop/pull/36) at `23b331b81391ee2414770ea818812ce66dcb11d0`, based on `2776086`.

The local checkout started on `main` at `2776086`, with no stash or additional implementation commits. The pre-existing untracked `.tool-versions` was preserved. The separately reported cloud checkout was not available here. Figma MCP returned the Starter-plan tool limit, so the implementation follows the PR's documented foundations and screen inventory; direct pixel comparison against the Figma screens remains pending.

Implemented: semantic CSS tokens, responsive home/collection/product/cart/checkout, shared native button, labeled field support, image fallback, localized currency and quantity controls, catalog search/category filtering, loading/error/retry/empty states, bag count and keyboard mobile menu. The footer uses factual portfolio content. English/German remain supported.

Demo mode is enabled in Netlify by default per the user's instruction. It uses repository seed catalog records and blocks Axios requests. Cart changes persist locally. Checkout explicitly reviews a demo without payment or order creation. Real API mode remains available with `VITE_DEMO_MODE=false`; Neon connection and remote deployment are deferred.

Checks: ESLint, TypeScript, frontend production and demo builds, formatting, 43 backend tests and 55 frontend tests passed. Browser checks use simulated data, not Neon. Responsive checks cover 320, 390, 768 and 1440 pixels. Chromium interaction checks passed for search, empty results, filters, add/remove, quantity changes, persistence, demo checkout review and menu Escape, with no browser exceptions. External catalog photos/fonts were blocked for this offline browser run, exercising the image fallback and font fallbacks. Source image quality and Eucalyptus photo/size mismatch from the handoff remain unresolved; the gallery bounds the image rather than enlarging it to fill the stage.

Netlify configuration and the Express function adapter are prepared and adapter-tested, but a real Netlify deploy/bundle and Neon connection have not been verified. Follow [deployment setup](deployment.md) when credentials and environment settings are available.

## Subsequent visual refinement

With the user's explicit permission to depart from the handoff, the storefront now uses a forest-green/ivory editorial direction, a single navigation, bundled fonts, local catalog photographs and a generated atmospheric hero. The collection includes price/name sorting, a result count and a reset control. Add-to-bag feedback is nonmodal. About, FAQ and demo account pages share the new identity; the demo account explains the unavailable sign-in flow. Details and asset provenance, including the image prompt, are in [visual assets](visual-assets.md). Existing real API/authentication paths remain available with demo mode disabled.

Final visual verification: the polished demo was checked at 320/390/768/1440px across home, collection, product, cart, checkout, about, FAQ and account. Search, empty results, category filtering, price sorting, add/remove, persisted quantities, demo checkout review, FAQ expansion and Escape navigation passed without browser exceptions. The final image is WebP (~214 KiB) and catalog photos/fonts are local, so the preview no longer depends on external asset availability. Frontend lint, strict types, 55 tests, demo build and repository formatting passed after the refinement.
