# AGENTS.md: architecture website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - buildings: `.bl__pin` `.bl__track` `.bl__item` `.bl__shift` `.bl__img`
  - scan: `.sc__frame` `.sc__line` `.sc__steps` `.sc__step` `.sc__tick`
  - floors: `.fl__frame` `.fl__list` `.fl__slice` `.fl__floor`
  - the scan and floors scenes mark the step and floor being read with `data-lit` and `data-active`, which the CSS styles.
- Interactive parts: `components/ui/NavBar.tsx` uses `.nav__toggle` `.nav__menu` `.nav__close` and the ids `navigation` and `nav-menu`; `components/ui/ContactForm.tsx` uses `.ct__status` with its `data-sent-text` and `data-error-text`.
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Midblock` is 8.
- The smeared slabs in the opening and contact are one street photo stretched sideways with CSS: to change it, replace the same URL in all eight opening layers and both contact slabs. The floors section uses one photo for all seven slices, the scan section one photo twice.
- Project card widths and heights come from `--plot` and `--h` on each building: `--plot` is the plot width in metres, used as a relative width.
- The scroll motion reads these classes, so keep them on the same elements: opening `.op__stage` `.op__slab` `.op__slab--gap` `.op__floor` `.op__img` `.op__copy` `.op__block` `.op__hold`; buildings `.bl__pin` `.bl__track` `.bl__item` `.bl__shift` `.bl__img` `.bl__pavement`; scan `.sc__frame` `.sc__smear` `.sc__line` `.sc__steps` `.sc__step` `.sc__tick`; colours `.co__bands` `.co__fill` `.co__label`; floors `.fl__frame` `.fl__slice` `.fl__list` `.fl__floor`; studio `.st__row` and the `.m-photo` in each portrait; contact `.ct__stage` `.ct__slab--l` `.ct__slab--r`.
- Colours and fonts are variables in the tokens file in `styles/`: page background pale sky, text and dark sections navy, cream blocks, brick red stripes, sand, door green, tram blue, red scan line, plaster pink; body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, phone, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Bring us a plot (nav, opening, footer) and Add a plot (register): now `#contact`; the owner's booking or enquiry URL, or leave them on the form.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `plot`, `width`, `role`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Midblock (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (14, Unsplash: opening 1, contact 1, buildings 5, scan 1, neighbours 1, floors 1, studio 5): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- The offer "plots under ten metres wide" (opening, register, footer, description) and the city: Bristol (contact, footer).
- The studio address "Ropewalk Yard 9, Bristol BS1 6XN" (contact, footer); the phone +44 117 000 0000 and the email studio@midblock.example (contact, footer).
- Hours: "Monday to Friday, 9:00-18:00. Site walks on Thursdays." (contact).
- Company facts: "Since 2014", "Eleven buildings", "Forty-one gaps mapped across the city", narrowest plot "2.9 metres at 9 Ropewalk" (opening, floors, FAQ) and "© 2026 Midblock Architects Ltd. Registered in England." (footer).
- Five projects with invented addresses, plot widths, floors and years: 11 Kerr Lane, 4 Saltmarket Row, Quay 27, Mill & Ash corner, 18 Weir Road (buildings; the names also appear in colours).
- 9 Ropewalk details: between a garage and a print shop, seven floors, a bike workshop, a roof garden, a 28 m² studio, a flat let at a fixed rent (opening, floors).
- The method: filming the street with a slit camera from first light to midnight, times 05:40, 12:10, 19:30, 23:55, "one contractor" and a street that stays open (opening, scan).
- The register: eight plots with addresses, widths, depths, orientations and statuses, "updated every month", listed "with their owners' agreement" (register, FAQ).
- Colour stories with dates: a render "painted in 1932 and repainted four times", a door "painted in 1958", a tram shelter (colours).
- Testimonials from invented people: Ines Calder, Tom Abara, Margit Holm (neighbours).
- Team names and roles: Owen Marsh, Hana Okafor, Leo Varga, Mei Lindqvist, Jun Park (studio); the portraits are stock photos of other people.
- FAQ answers: plot sizes, the free first visit, the distance from the studio, plot owners, about two years from scan to keys (FAQ).
- Service: "We reply within a week" (contact text and the sent message in `ContactForm.tsx`).

## Known limits
- Without JavaScript the phone menu button cannot open the overlay, and the top links are hidden at 900 px and below.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, the page shows its still layout: the opening keeps its slabs as smeared streaks over the sky, the five buildings wrap onto rows instead of walking sideways, the method photo stays sharp with no scan, and the floor slices, portraits, colour bands and contact slabs rest in place.
- The opening's six side slabs, the seven floor slices and the five portrait heights are set one by one in CSS `:nth` rules; an extra slab, slice or portrait needs its own rule.
- On phones the opening's second screen is taller than the viewport, so the climbing bands are mostly seen behind and around it.
- The floors photo has a white sky: when the slices slide apart, their white ends read as white blocks on the navy ground.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Midblock left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #d9e4f0, `primary` or `on-surface` #1a2430, `cream` #f3eeed, `secondary` #b9471f, `tertiary` #e7a36a, `door-green` #3f6964, `tram-blue` #26419b, `signal-red` #d22630, `white` #ffffff, `slate` #475463, `sky-high` #a9c1dd, `plaster` #e6dad8. Fonts: `font-mozilla-headline`, `font-mozilla-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__bar`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
