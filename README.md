# Saurabh Kandale — Portfolio

Personal portfolio for **Saurabh Kandale**, Full-Stack Software Engineer working across React, Next.js, TypeScript, Node.js, MongoDB, and SQL.

## Highlights

- **Light & Dark Themes**: Daylight Alabaster (`#EFEFE9`) default with instant Anodized Graphite (`#101113`) dark mode toggle persisted in `localStorage` without flash of unstyled content.
- **Scroll-Morphing Frosted-Glass Header**: Full-width edge-to-edge header at top of page that smoothly morphs into a floating translucent glass capsule aligned with the main content column on scroll.
- **Full-Stack Hero Composition**: Interactive tabbed TypeScript showcase (`api/orders.ts` & `Storefront.tsx`), session-scoped cache control, and Web Vitals indicators on desktop, with a streamlined mobile-first hero layout on small viewports.
- **Personal & Client Projects**: Interactive previews and architecture highlights for **Explify**, **BridgeKit**, and **PCV & Company**.
- **Experience & Stack Matrix**: Company switcher covering **Maxxton Software**, **Sincro (DealerOn)**, and **BHyve**, paired with a filterable frontend & backend stack matrix.
- **Command Palette (`⌘K` / `Ctrl+K`) & Printable Resume**: Keyboard quick-jump modal and print-ready resume view.
- **Netlify-Ready Contact Form**: Static HTML skeleton (`public/__forms.html`) with honeypot spam filtering and client-side validation.

## Security Measures

- **Strict Content Security Policy (CSP)**: `script-src 'self'` (no inline scripts or `eval`), `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, and `upgrade-insecure-requests` configured in `netlify.toml`.
- **Transport & Isolation Headers**: `Strict-Transport-Security` (HSTS with `preload`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and `Cross-Origin-Resource-Policy`.
- **Safe Links & Forms**: Every external `target="_blank"` link enforces `rel="noopener noreferrer"`; contact form enforces input length caps, topic allowlisting, and honeypot filtering.
- **No Production Sourcemaps & Clean Dependencies**: `build.sourcemap: false` in Vite, zero `npm audit` vulnerabilities, GitHub Actions CI with least-privilege `contents: read`, and weekly Dependabot updates.

## Local Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Deployment (Netlify)

Configured via `netlify.toml`:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22`
