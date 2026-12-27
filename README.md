# Studio Solène

Studio Solène is a fictional Belgrade nail studio portfolio. The single-page site uses Vite, React, TypeScript and CSS. English is the default. Serbian Latin is available in the header, mobile menu and footer. Only the language setting is saved in local storage.

## Run locally

Use Node.js 24 and npm with the committed lockfile.

```sh
npm ci
npm run dev
```

## Verify a release

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
npm run preview
```

The build also runs the type check. Playwright starts Vite Preview on port 4173 against the existing production build. Stop any other process using that port before testing. To use an installed Chromium instead of downloading a browser, run `CHROMIUM_PATH=/usr/bin/chromium npm test` with the appropriate executable path.

The suite covers 360, 390, 768, 1024 and 1440 CSS pixels, both locales, local assets, anchors, the sticky header, mobile navigation, keyboard controls, dialogs, selected treatments, all four looks, bilingual metadata, currency formatting, the demo restrictions, visit questions and axe checks. Review image crops, line breaks and keyboard behavior manually for new content.

## Demo boundaries

- Mila, the portrait and story, the studio and all services, prices and hours are illustrative. The nine supplied WebPs in `public/images` are AI-generated concept materials.
- The booking preview has no inputs, available times, submissions, confirmations, payments or backend. General invitations preview the Signature Manicure. Service and gallery invitations display the corresponding selection.
- The map is a decorative local placeholder. Only an explicit click opens Google Maps at Republic Square. This is an example point, not a verified salon address.
- The demo has a noindex directive in `index.html` and blocks crawling in `public/robots.txt`. These do not provide access control.
- Cormorant Garamond and Manrope are bundled locally via Fontsource under the SIL Open Font License. The license files are served from `public/`.

## Create a client variant

1. Start a separate project for the client. Edit `src/content.ts` for the name, city, country, map link, hours, prices, durations, language strings, gallery order and image descriptions. Replace the founder content and all illustrative material with approved, licensed client assets. Update intrinsic sizes, the SVG monogram, the circular lettering, document metadata and image preload as appropriate.
2. Set `studio.currency` to an ISO 4217 currency code such as `RSD`, `EUR` or `BAM` and update each `treatments` price explicitly in that currency. The formatter uses the selected language and performs no currency conversion. Confirm pricing, duration, address and hours with the business. Change `samplePrices` and `sampleVisit` only once those facts are verified. Review the visit notes and both translations.
3. Set `studio.bookingProviderUrl` to the verified HTTPS booking page and set `studio.demo` to false. The shared Reserve component in `src/ui.tsx` then links directly to the provider. A missing or non-HTTPS URL falls back to the preview. No data is sent with the link. Add provider-specific deep links only if supported and verified.
4. Replace both translations of `studio.description`. Match the English title and description in `index.html`, including the Open Graph and Twitter tags read by crawlers before JavaScript runs. Replace both social image URLs with an absolute URL on the verified client domain. Review privacy disclosures and update the tests to reflect the live integration. Remove both indexing restrictions only once public indexing is approved. Rebuild and check every entry point in both languages.

## Vercel deployment

The [production demo](https://studio-solene1.vercel.app/) deploys from `dordijesubstack-lgtm/studio-solene` via the Vercel GitHub integration. Select **Vite**, repository root `./`, production branch `main`, Node.js 24, install command `npm ci`, build command `npm run build` and output directory `dist`. No environment variables or server functions are required. Keep the demo restrictions enabled. After deployment, check the production link and language persistence on a phone.
