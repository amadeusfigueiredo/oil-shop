# Oylo visual direction and assets

The user authorized a new visual direction beyond the initial Figma handoff. The polished storefront uses warm ivory, forest green, locally served editorial serif/body fonts, a single responsive navigation, and real catalog photographs. Home, collection, product, about, cart and checkout share the same palette and controls.

## Editorial image

- The original generated PNG was converted without changing its composition to WebP (218,270 bytes, versus 2.5 MB), for faster page loading.
- Saved asset: `frontend/public/assets/oylo-editorial.webp`.
- Generated using the built-in image generation tool, not the fallback CLI.
- Final prompt: “Use case: photorealistic-natural. Asset type: premium botanical oil shop editorial hero photograph, landscape 3:2. Primary request: quiet, tactile still life of a single unbranded small amber glass essential oil bottle with black ribbed cap on a pale limestone plinth, a sculptural olive branch and a few restrained lavender stems resting on warm ivory linen, against a softly lit warm taupe plaster wall. Art direction: contemporary independent perfumery editorial, sophisticated restrained composition, real material texture, warm late afternoon side lighting from the left and beautiful long soft botanical shadows. Bottle positioned around the middle right, ample breathing room and no clutter, natural photographic detail, warm cream and dark olive palette, subtle desaturated lavender. No text, no labels, no logos, no rendered website UI, no watermark. This is atmosphere photography, not a representation of a specific branded catalog product.”

## Catalog photography

Four existing product photographs were downloaded without alteration from the seed catalog's `https://oylo-images.s3.us-east-2.amazonaws.com/` source and are stored in `frontend/public/assets/catalog/`:

- `lavender.jpg`: `oil_lavender_15_ml.jpg`
- `grapefruit.jpg`: `oil_grapefruit_15_ml.jpg`
- `eucalyptus-blue.jpg`: `oil_eucalyptusBlue_15_ml.jpg`
- `angelica.jpg`: `oil_angelica_5_ml.jpg`

These illustrate the sample catalog. The existing Eucalyptus photo/seed size discrepancy remains documented in the design handoff; no live data has been changed. Catalog images remain bounded to their useful resolution. Failed images still receive a local fallback.

## Fonts

Lato Regular/Bold and Cormorant Garamond Medium/Medium Italic are served locally from `frontend/public/assets/fonts/`. Their SIL Open Font Licenses are included alongside the font files. The site no longer requests Google Fonts at runtime.
