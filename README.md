# MOREVA website

Next.js, plain JavaScript (no TypeScript), plain CSS.

## Start

1. Install Node.js 20.9 or newer.
2. Open this folder in Antigravity and open the terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open http://localhost:3000

The first run needs internet, because the fonts come from Google Fonts.

## Where to change things

| To change | Open |
|---|---|
| Prices, product names, descriptions | `src/data/products.js` |
| Founders' names, phone, email, address | `src/data/site.js` |
| FAQs | `src/data/faqs.js` |
| Colours and layout | `src/app/globals.css` |
| Story text | `src/components/Story.js` |
| Story movement | `src/lib/story-engine.js` |
| Photos | `public/images` |

## Add videos later

Save the frames like this:

- `public/frames/leaf/desktop/0001.webp` to `0060.webp`
- `public/frames/leaf/mobile/0001.webp` to `0036.webp`
- the same for `sun` and `mill`

Then change `mode: "stills"` to `mode: "frames"` in `src/data/story.js`. If a scene has no frames, it keeps using photos.

## Before going live

- Checkout opens the Shopify store. If this site will use moreva.in, first move the Shopify store to another address, such as shop.moreva.in, and set it as `NEXT_PUBLIC_SHOPIFY_URL`.
- Check every price against Shopify.
- Place one real test order.
