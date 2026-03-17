# Landing Page

The root route (`/`) renders a four-section landing page. Product listing remains at `/products` (will move to `brand/products` later).

## Sections and components

| Section | Component | Location |
|--------|-----------|----------|
| 1. Header + Hero | `HeaderHero` | `app/components/landing/HeaderHero.tsx` |
| 2. Bespoke program overview | `BespokeOverview` | `app/components/landing/BespokeOverview.tsx` |
| 3. Behind the seams (features) | `BehindTheSeams` | `app/components/landing/BehindTheSeams.tsx` |
| 4. Let’s connect / footer | `LetsConnect` | `app/components/landing/LetsConnect.tsx` |

## Design tokens

- `--landing-green`: `#1e433e` (dark forest green)
- `--landing-green-deep`: `#1a453a` (deeper green for sections 2 & 4)
- `--landing-beige`: `#f5f5ec` (off-white)
- `--landing-beige-warm`: `#f5f3ed` (warm beige for Behind the seams)
- `--landing-muted`: `#d6d6e0` (light purple-grey for secondary text and ribbon layer)

Defined in `app/globals.css`.

## Assets

Place Figma exports in **`public/assets/landing/`**. Required filenames:

- `hero-media.mp4` – Hero right column (autoplay, muted, loop)
- `bespoke-icon.png` – Section 2 top icon
- `bespoke-diagram.png` – Section 2 centre (monitor + Shopify + customization types)
- `feature-shopify-integration.png` – Card 1
- `feature-drag-drop.png` – Card 2
- `feature-auto-file.png` – Card 3
- `icon-waitlist.svg` – “Join the waitlist” button
- `icon-signup.png` – “Sign up for the launch” button
- `icon-follow.png` – “Follow us” button

Until these exist, the page still renders; image slots show broken or empty. See `public/assets/landing/ASSETS_README.md` for the same list.

## Waitlist email (shared logic)

Email signup for the waitlist/launch is used in two places: **HeaderHero** (hero section) and **LetsConnect** (after “Sign up for the launch”). Logic is shared to avoid duplication.

| Piece | Role |
|--------|------|
| `app/utils/emailValidation.ts` | `validateEmail(value)` – single source for email regex validation. |
| `app/constants/waitlist.ts` | `WAITLIST_EMAIL_API_BASE`, `WAITLIST_EMAIL_API_PATH` – API base URL and path for the waitlist email endpoint. |
| `app/hooks/useWaitlistSubmit.ts` | Hook: email state, validity, loading, toast visibility, `handleEmailChange`, `handleSubmit` (calls API), `canSubmit`. Used by the form component. |
| `app/components/landing/WaitlistEmailForm.tsx` | Shared UI: email input + submit button + success toast. Props: `variant` (`hero` \| `connect`), `placeholder`, `buttonLabel`, `buttonIconSrc`. Renders with correct styles per section. |

- **HeaderHero**: Renders `<WaitlistEmailForm variant="hero" ... />` with “Join the waitlist” and waitlist icon.
- **LetsConnect**: Renders `<WaitlistEmailForm variant="connect" ... />` after the “Sign up for the launch” button, with “Notify me” and no icon.

Validation and API URL live in utils/constants so both components stay in sync and changes (e.g. API URL) are made in one place.

## Figma

If the Figma file is view-only: export each asset above from the design and drop into `public/assets/landing/` with the names above. For pixel-perfect spacing/fonts, you can export CSS or specs from Figma (Inspect panel) and we can align any component to those values.
