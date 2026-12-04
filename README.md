# Portfolio

Personal engineering portfolio for Hanideepu Kodi — built with React, TypeScript, Tailwind CSS v4, and Framer Motion.

Structurally and motion-wise modeled on [hytz.co.in](https://www.hytz.co.in/) (constellation hero, scalloped stat/step cards, rotating footer badge, blur-reveal text), reskinned to a terracotta/charcoal palette with original content.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Assets still needed before launch

The project previews in `src/components/mocks/` (Kodoc, SalesDoc, KodiLLM) are original illustrative UI sketches, not real screenshots. Before launch, swap in:

- Real Kodoc screenshots (upload, organization, search) — replace `KodocMock`.
- Real SalesDoc dashboard view (sanitized) — replace `SalesDrMock`.
- Real KodiLLM screenshots (repo settings, run history, logs) — replace `KodiLLMMock`.
- Confirm the AI Sales DR → SalesDoc rebrand is reflected everywhere public-facing (resume, LinkedIn) before this site goes live, so the names match.
- Double check all GitHub links resolve (`github.com/Hanideepu-Kodi/...`) and the résumé is up to date if you add a download link.
