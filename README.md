# Brohirium

Marketing site for **Brohirium**, a Utah home-buyer protection and preventive maintenance brand. Hearth, Warden, and Citadel plans, a Standard ($100) or Zero-Deductible ($0) service fee, and maintenance add-ons that recalculate the monthly and annual price in the browser.

The summer pilot covers Salt Lake, Davis, Utah, Weber, and Summit counties. Quotes stay on the device. Nothing is billed.

## Run it

```bash
npm install
npm run dev
```

The dev server listens on [http://127.0.0.1:4721](http://127.0.0.1:4721).

```bash
npm run build
```

`npm run build` typechecks with `tsc -b` and writes a production bundle to `dist/`.

## What’s on the page

- Sticky navigation with a custom crest, section links, and a Build Your Plan button
- Editorial hero with the Wasatch horse-lord photograph
- Comparison with American Home Shield, First American, and Choice
- Plan builder: tier, service-fee toggle, Monthly Maintenance Club, and à-la-carte visits
- Three-step video triage (“Telehealth for your home”)
- Maintenance and the electric van fleet
- A RESPA-plain partner section for real estate, title, and lending
- FAQ accordion and a quote dialog with an instant confirmation state

## Pricing

Published pilot rates live in `src/data/plans.ts`.

| Plan | Standard ($100 service fee) | Zero-Deductible ($0 service fee) |
| --- | --- | --- |
| Hearth | $49/mo · $499/yr | $64/mo · $649/yr |
| Warden | $79/mo · $799/yr | $99/mo · $999/yr |
| Citadel | $119/mo · $1,199/yr | $149/mo · $1,499/yr |

Maintenance add-ons: quarterly furnace filters $10/mo, paint/cabinet/floor touch-ups $25/mo, window washing $20/mo, carpet cleaning $15/mo, quarterly car detailing $40/mo. The Monthly Maintenance Club bundles all five at $89/mo ($890/yr).

Annual prices are the pay-in-full rate, lower than twelve monthly drafts. The service fee is per visit, not part of the subscription.
