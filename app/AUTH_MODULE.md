# Auth Module

All auth-related code lives under `app/auth/`.

## Routes

| Route | Screen | Flow |
|-------|--------|------|
| `/auth/login` | Login | Login → Forgot password |
| `/auth/forgot-password` | Forgot password | From login |
| `/auth/signup` | Sign up | Register flow start |
| `/auth/verify-email-code` | Verify code | After signup |
| `/auth/brand-information` | Personal info | After verify code |

## Structure

- `app/auth/components/` – AuthLayout, AuthLogoSection (two-section layout and logo panel).
- `app/auth/constants/authRoutes.ts` – Route paths (`/auth/login`, etc.).
- `app/auth/utils/authFormHandlers.ts` – Form submit handlers (console.log for now).
- `app/auth/login/`, `app/auth/forgot-password/`, etc. – Route pages.
- Shared UI – `app/components/ui/` (Input, Button, OtpInput) used by auth pages.

## CSS Variables (globals.css)

- `--auth-primary` – Button and logo panel green (#00392a).
- `--auth-input-border` – Input/OTP border (#bdbed4).
- `--auth-bg-page` – Page background (#f6f5f1).

## Typography (Garet Variable)

- **Heading** – `.auth-heading`: 700, 28px, line-height 100%.
- **Sub-text/labels** – `.auth-subtext`: 300, 16px.

## Form Handling

Handlers in `app/auth/utils/authFormHandlers.ts`. They currently `console.log` the form object; later they will call APIs and Redux.

## Navigation

No auth links in the navbar yet; use URLs directly (e.g. `/auth/login`, `/auth/signup`).
