# Free HTML architecture website template with scroll animations and no libraries

Architecture website template: a one-page HTML site for a small architecture office, with a projects row that walks sideways, a four-step method, a register table, five team portraits and an enquiry form. Among free architecture website templates, it suits an office showing a few projects with plot width, floors and year. Street photos sharpen as you scroll, in CSS with no libraries, about 27 KB gzipped; AGENTS.md guides an AI coding agent.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/architecture-website-template/)** · **[Use this template](https://github.com/new?template_name=architecture-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/architecture-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/midblock/)**

<a href="https://8bsite.github.io/architecture-website-template/"><img src="previews/desktop.png" alt="Architecture website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/architecture-website-template/"><img src="previews/phone.png" alt="Architecture website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/architecture-website-template/"><img src="previews/scroll.gif" alt="Architecture website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/architecture-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/architecture-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/architecture-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/architecture-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Turn this template into the site for <my architecture office: name, city and address, projects with plot width, floors, year and photos, working steps, the team with roles, hours, how a client sends an enquiry>. Replace first the office name, city, five project cards, register table and team, and set the footer wordmark's length number to the new name's character count. Motion is CSS scroll-driven animation plus the inline motion kit: keep the gate script, the section ids, the data-8b-section and data-8b-motion attributes and the form fields name, email and plot; add no library. Never invent hours, addresses, licences, reviews or contacts; ask me.
```

Before touching the design of an architectural website template, gather what only the office knows: its name, city, address, phone, email, opening hours, every real project with plot width, floors and year, and each person's role. An agent left alone may fill gaps with plausible inventions, so whether you use this [website template for vibe coding](https://8b.com/templates/vibe-coding/) through Claude Code, Cursor or Codex, tell it to stop and ask. A project card gets its width from the inline --plot value, which is the plot width in metres. The section ids, the form fields name, email and plot, and every class AGENTS.md names should stay as they are, since the contact script reads the fields.

No agent? Click **[Use this template](https://github.com/new?template_name=architecture-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: top bar: wordmark, four section links, Bring us a plot button; phone menu overlay.
- **We build in the gaps a city leaves.**: first screen: headline on stepped blocks between slabs of a street photo, then a manifesto and three short facts. Smooth wheel scrolling throughout. The first screen holds while street-photo slabs grow and squeeze from streaks of colour into focus, the middle photo opens from a slit and the headline blocks drift up; then a smeared band climbs over the street.
- **Five buildings, none wider than a bus**: projects walked sideways: five buildings at their relative plot widths, each with a plate. Pinned, the five buildings pass sideways as you scroll; each photo sharpens from a smear and shifts inside its frame.
- **We read a street for a whole day**: method in four steps beside a photo crossed by a red scan line. Scrolling the four steps sends a red line across the photo, leaving a smeared copy behind and lighting each time label.
- **The gap register**: table of entries with status badges (demo: a public list of plots). In view, three colour stripes grow from hairlines and the heading, text and button slide in from alternating sides.
- **Borrowed colours**: six full-width colour bands, each with a name, a sentence and where it is used. Tied to scroll, the six bands unroll downwards one by one, each label wiping in from the left.
- **What the neighbours said**: three testimonials on blocks at stepped heights, with one photo. In view, the three neighbour quotes enter from left and right in turn while the photo squeezes from a streak into focus.
- **9 Ropewalk, floor by floor**: one project floor by floor: a building photo cut into seven slices beside a list of seven levels. Reading down the seven levels slides the photo's slices left and right, and the slice for the level being read sits nearest to aligned.
- **Five people, one long table**: team: five portraits at stepped heights with names and roles. Tied to scroll, the five portraits rise or drop into their stepped row, each sharpening from a streak.
- **Questions we hear on site**: questions and answers (native &lt;details&gt;). The heading and its intro slide in from opposite sides as the section comes into view.
- **Bring us a plot**: enquiry form between two street-photo slabs, then address, phone, email and hours. Tied to scroll, two street-photo slabs slide in from the edges towards the form and sharpen from streaks.
- **Footer**: colour bands, width-filling MIDBLOCK wordmark, links, address, copyright and the Design: 8B credit. As the footer comes into view, four colour stripes grow from hairlines above the full-width wordmark.

## Design

![#d9e4f0](https://img.shields.io/badge/-%23d9e4f0-d9e4f0?style=flat-square) page background, pale sky  
![#1a2430](https://img.shields.io/badge/-%231a2430-1a2430?style=flat-square) text, buttons, dark sections  
![#f3eeed](https://img.shields.io/badge/-%23f3eeed-f3eeed?style=flat-square) cream blocks: the headline block, two of the three facts, the first quote, the form panel  
![#b9471f](https://img.shields.io/badge/-%23b9471f-b9471f?style=flat-square) brick red stripes, hovers  
![#e7a36a](https://img.shields.io/badge/-%23e7a36a-e7a36a?style=flat-square) sand: third block on the first screen, labels on navy, one colour band  
![#3f6964](https://img.shields.io/badge/-%233f6964-3f6964?style=flat-square) door green: badge markers and one colour band  
![#26419b](https://img.shields.io/badge/-%2326419b-26419b?style=flat-square) tram blue band  
![#d22630](https://img.shields.io/badge/-%23d22630-d22630?style=flat-square) red scan line and thin red bands  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) register and team sections, text on navy  
![#475463](https://img.shields.io/badge/-%23475463-475463?style=flat-square) muted grey-blue for small labels, table headings, notes and rules on navy  
![#a9c1dd](https://img.shields.io/badge/-%23a9c1dd-a9c1dd?style=flat-square) upper end of the sky gradient behind the first screen  
![#e6dad8](https://img.shields.io/badge/-%23e6dad8-e6dad8?style=flat-square) plaster pink blocks and one colour band

**Mozilla Headline**: section headings and the wordmark: condensed, semi-bold, tight lines. **Mozilla Text**: body text, buttons, form fields and spaced uppercase labels (Google Fonts). Square-cornered blocks of flat colour stand on a pale sky, stepped like facades along a street. Photos are cut into vertical slabs or sized by each plot's relative width above a striped pavement. Colour bands, 2px rules and portraits at stepped heights carry the street idea down the page.

## Questions

**Does the enquiry form send anything?**  
No. As shipped, it validates the name, email and plot address, then thanks the visitor with a short line and wipes the fields; no request leaves the page. To receive enquiries, connect it to Formspree or, on Netlify, to Netlify Forms; AGENTS.md gives the code for both. The thank-you text also promises a reply within a week, so change that to your own promise.

**Can I show floor plans and drawings on this architectural website template?**  
Not as a viewer. The floor by floor section slides slices of one building photo, and the project cards are plain blocks, so a zoomable plan or a CAD file is not included. You can add a plan as an ordinary image inside a card or link a PDF, and AGENTS.md says which classes to keep while you do.

**Are there architecture portfolio website examples I can look at?**  
The live demo is one. It shows an invented small office with five projects, an eight-row register and a five-person team in a single HTML file. Every name, address and figure in it is made up, so replace them and swap the photos before publishing. In v0, the architecture card among the [templates for v0](https://8b.com/templates/for-v0/) starts a chat from its files.

## Is it the right base?

Among website templates for architects, this one suits a practice with about five projects worth showing and a method to explain. A builder who quotes jobs after a site visit is better served by the [contractor](https://8b.com/templates/ashlar/) template, built around services, prices and visits. This is the light build. Compared with the GSAP version it looks and scrolls alike yet loads no animation library and no CDN script: one file that comes to about 27 KB gzipped, against about 71 KB and three extra requests for GSAP. What it cannot do as shipped is give each building its own page, since the project cards are plain blocks, not links.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, phone, email) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/architecture-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 125 KB, no build step. Chrome and Edge 108+, Safari 16+, Firefox 110+ (it uses container query units, cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 93 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
