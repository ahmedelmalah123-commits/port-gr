# Mala7 Creative Portfolio

A bilingual creative portfolio for Ahmed Al-Malah, built with Next.js App Router, TypeScript, and local fonts. The site is intentionally art-directed around the Mala7 mark: oversized editorial type, asymmetrical project spreads, alternating warm-paper and ink fields, and controlled red accents.

## Run locally

```powershell
pnpm install
pnpm dev
```

Open `http://localhost:3000` for English or `http://localhost:3000/ar` for Arabic. Production commands are `pnpm build` and `pnpm start`.

## Routes and structure

- `/` and `/ar`: localized homepages with matching language and text direction.
- `/work/[slug]` and `/ar/work/[slug]`: statically generated editorial case pages.
- `src/lib/content.ts`: bilingual project content and source-backed descriptions.
- `src/components/portfolio.tsx`: shared navigation, homepage presentations, and differentiated case-study patterns.
- `src/components/mobile-menu.tsx`: touch-friendly disclosure navigation that closes after an in-page selection.
- `src/components/lightbox.tsx`: native-dialog image viewer with keyboard dismissal and backdrop close.
- `src/components/reveal.tsx`: one-time, reduced-motion-aware scroll reveal.
- `src/app/globals.css`: design tokens, art direction, layout, responsive rules, and interactions.

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| Mala7 red | `#E5352B` | Focus, small emphasis, directional accents |
| Ink | `#0B0B0B` | Dark sections and primary text |
| True black | `#000000` | Deep contrast where needed |
| Cream | `#FFFFF8` | Text over ink and high-light surfaces |
| Warm paper | `#F2EFE8` | Main page surface |
| Soft surface | `#E8E4DB` | Cards and layered identity spreads |
| Muted text | `#5C5852` | Secondary text |
| Rules | `#D3CEC4` | Hairlines and dividers |
| Display | Space Grotesk Variable | Oversized Latin headings and metadata |
| Body | Inter Variable | Latin body copy and UI |
| Arabic | IBM Plex Sans Arabic | Arabic display and body copy |
| Motion curve | `cubic-bezier(.22,.7,.2,1)` | Shared easing |
| Motion timings | 160 / 260 / 400 ms | Fast, standard, and slow transitions |
| Content width | `1440px` max | Main editorial grid |

Project/client marks are presented within their own artwork and are not used as Mala7 interface colors or identity elements.

## Available assets used

- Mala7 light/dark wordmarks and red symbol, copied from the supplied brand assets.
- Ahmed's portrait was available inside `Ahmed-Al-Malah-Career-Poster-Glass-NewPhoto.png`; `public/assets/brand/ahmed-portrait.jpg` is a restrained crop for the hero.
- The two supplied Facebook Insights captures are copied to `public/assets/evidence/` and remain unchanged. Their displayed comparison periods are described cautiously; no values have been added or inferred.
- Supplied Kakomen and medical identity covers and presentations, plus Green Crescent, GoodHealth, and SEKKA visuals.
- The SEKKA work is clearly labeled as a separate identity and a selected visual excerpt.
- Local fonts are installed in the project; no remote font requests are required.

## Assets present but not published as portfolio content

- `logo_001`–`logo_040` and six named logo files are present in the supplied logo folder. Their ownership and relationship to completed client projects are unclear, so they are not presented as forty independent identity projects.
- Two CV DOCX files are present on the Desktop. They are developer-oriented drafts with unfinished date/contact placeholders, so they are not linked as a finished creative CV.

## Items awaiting confirmed source material

- A completed creative CV, suitable as a public download.
- Confirmed software/AI tools and their authentic product marks. The current developer CV mentions tools, but the visual showcase remains unpublished until the portfolio tool list is explicitly confirmed.
- Standalone 3D icons or models: none were found among the supplied design image assets. The portfolio uses a restrained dimensional treatment through composition and layering instead of fabricating 3D objects.
- A final public contact destination. The available CV contains placeholders, so no email or contact CTA is invented.
- Project role, ownership, client permission, dates, and outcome details where the supplied artwork does not establish them.

## Implementation acceptance checklist

- [x] English and Arabic homepage and project routes.
- [x] Distinct visual presentations for analytics, brand identity, campaign creative, graphic design, and experiments.
- [x] Original analytics captures are prominent and open in an accessible lightbox.
- [x] Project artwork uses keyboard-visible focus states and responsive touch-friendly links.
- [x] Mobile menu, single-column evidence comparison, and responsive case layouts.
- [x] Mobile navigation closes after a section or language link is selected.
- [x] Smooth anchor navigation and restrained scroll reveals; reduced-motion preference is respected.
- [x] No custom cursor, autoplay motion, assumed tool logos, unverified CV download, or fabricated statistics.
- [ ] Add confirmed tool list/logos, final contact link, and completed creative CV when those assets are ready.
