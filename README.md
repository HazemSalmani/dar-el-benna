# Dar El Benna — Premium Digital Menu

A Michelin-inspired, mobile-first digital menu for **Dar El Benna**, a Tunisian
restaurant. Built as a fast, elegant single-page experience with dark/light
themes, three languages (Français / العربية / English), search, filters,
favorites, a fullscreen dish preview, and a QR code for on-table access.

> Refactor of the original static HTML/CSS menu into a modern, component-based
> React + TypeScript application — same content, dramatically upgraded UX.

## ✨ Features

- **Premium design system** — charcoal / warm-white / gold / beige / deep-green
  palette, Cormorant Garamond + Cinzel + Inter + Amiri typography.
- **Dark & light themes** with a smooth animated toggle (persisted).
- **Trilingual** UI with full **RTL** support for Arabic (persisted).
- **Menu explorer** — sticky category chips, live search, and filters
  (Popular / Chef's choice / New / Vegetarian / Favorites).
- **Dish details** — modal with badges, spice level, allergens, ingredients,
  prep time and a **fullscreen image preview** (lightbox).
- **Favorites** saved to `localStorage`.
- **Restaurant sections** — About, Chef's recommendations, Opening hours with a
  live open/closed indicator, Contact (WhatsApp / call / directions / Instagram),
  QR code, and an Instagram gallery.
- **Micro-interactions** with Framer Motion, skeleton image loading, scroll
  progress bar, back-to-top, share / copy-link, floating WhatsApp order button.
- **SEO** — meta + Open Graph + Twitter cards + `Restaurant` JSON-LD, sitemap,
  robots, web manifest.
- **Accessible** — semantic landmarks, ARIA labels, keyboard-friendly, visible
  focus states, honors `prefers-reduced-motion`.

## 🧱 Tech Stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) (strict)
- [Vite](https://vite.dev/) build tooling
- [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first theming)
- [Framer Motion](https://www.framer.com/motion/) animations
- [lucide-react](https://lucide.dev/) icons · [qrcode.react](https://github.com/zpao/qrcode.react)

## 🚀 Getting Started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## 🗂️ Project Structure

```
src/
├── components/
│   ├── layout/      Header, Footer, Logo, ThemeToggle, LanguageSwitcher, ScrollProgress
│   ├── menu/        CategoryNav, SearchBar, FilterBar, DishRow, cards, DishModal, Lightbox
│   ├── sections/    Hero, About, ChefPicks, MenuExplorer, Hours, Contact, InstagramGallery
│   └── ui/          Badge, SpiceIndicator, FavoriteButton, DishImage, Skeleton, Reveal…
├── context/         AppContext (theme + language + i18n), FavoritesContext
├── data/            menu.ts (all dishes, typed) · restaurant.ts (contact & hours)
├── hooks/           useLocalStorage, useScrollProgress, useActiveCategory, useScrolled…
├── i18n/            translations.ts (fr / ar / en)
├── lib/             utils.ts, icons.ts
└── types/           domain models
```

## ✏️ Updating Content

- **Menu items** → `src/data/menu.ts` (fully typed; add badges, spice, allergens,
  descriptions, and — when available — a photo `image` URL per dish).
- **Contact, phone, WhatsApp, hours, address** → `src/data/restaurant.ts`.
- **UI copy / translations** → `src/i18n/translations.ts`.

> 📸 The dish cards are **photo-ready**: add an `image` URL to any dish and it
> replaces the elegant placeholder automatically — no code changes needed.

## 🌐 Deployment (Netlify)

The repo ships a `netlify.toml` (build command `npm run build`, publish `dist`).
Connect the GitHub repository in the Netlify dashboard, or point the existing
`darelbenna.netlify.app` site at it, for automatic deploys on every push.

---

Menu content © Dar El Benna. Engineering & design by **Hazem Salmani**.
