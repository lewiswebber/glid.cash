<p align="center">
  <a href="https://glid.cash"><img src="public/og.jpg" alt="Glid, a Bitcoin wallet for iPhone" width="100%"></a>
</p>

<h1 align="center">glid.cash</h1>

<p align="center">
  The website for <a href="https://github.com/lewiswebber/glid">Glid</a>, a self-custody Bitcoin wallet for iPhone.<br>
  Open code you can audit. In beta on <a href="https://testflight.apple.com/join/46EBt3te">TestFlight</a>.
</p>

<p align="center">
  <a href="https://glid.cash">Website</a> ·
  <a href="https://glid.cash/screens">Screens</a> ·
  <a href="https://glid.cash/features">Features</a> ·
  <a href="https://glid.cash/security">Security</a> ·
  <a href="https://glid.cash/support">Support</a> ·
  <a href="https://github.com/lewiswebber/glid">The app</a>
</p>

---

## Pages

| Route | What it is |
| --- | --- |
| `/` | Landing page: banner with the 3D phone, intro, design slideshow, waitlist |
| `/screens` | A gallery of the app's screens, in each theme and appearance. It follows the app and is updated as screens change |
| `/features` | Wallet features, grouped with app screenshots |
| `/security` | Keys, payment approval, backup and privacy |
| `/support` | Frequently asked questions and contact support |
| `/privacy`, `/terms` | Legal pages |

## Stack

| | |
| --- | --- |
| Framework | [Nuxt 3](https://nuxt.com) (Vue 3), prerendered pages |
| Styling | SCSS, no CSS framework |
| Motion | GSAP and ScrollTrigger, [Lenis](https://lenis.darkroom.engineering) for smooth scrolling, CSS scroll-driven animations where supported |
| 3D | [Three.js](https://threejs.org) for the phone in the banner |
| Font | Geist Mono, self-hosted |
| Hosting | Vercel (the waitlist sign-up is its only server route) |

## Getting started

Requires Node 20.12 or later.

```bash
npm install
npm run dev                    # http://localhost:3000
npm run build                  # production build, with the waitlist route
npm run generate               # static build in .output/public, without the waitlist route
node --test tests/*.test.mjs   # unit tests
```

Lenis is available anywhere as `useNuxtApp().$lenis`.

### Environment

The waitlist adds email addresses to a Notion database. Copy `.env.example` to `.env` and fill in:

| Variable | What it is |
| --- | --- |
| `NUXT_NOTION_TOKEN` | A Notion integration token |
| `NUXT_NOTION_DATABASE_ID` | The database the sign-ups are added to |

Without them the route answers 503. In production they are set in the host's environment. `.env` is git-ignored.

### Analytics

Google Tag Manager (`GTM-NLQTRHVK`) is included in production builds and disabled in local development. Set
`NUXT_PUBLIC_ENABLE_GTAG=true` or `false` before running Nuxt to override this (for static hosting, set it before
`npm run generate`). Destinations are configured in Google's tag interface.

## SEO

Page metadata and structured data are defined in `utils/seo.js` and applied with `usePageSeo`. The homepage describes the
app, the Support FAQ schema uses the displayed answers, and every page references the shared website and publisher entities.
Discovery files are `public/robots.txt`, `public/sitemap.xml` and `public/llms.txt`; keep all three aligned with new pages and
product changes.

Run `npm run build && npm run check:seo` to check the generated HTML and discovery files. After deployment, verify the live
URLs and use Search Console to monitor indexing; the local checks don't establish search rankings or rich results.

## Contributing

Conventions for the code, styles, animations and copy are in [`CLAUDE.md`](CLAUDE.md). Issues and pull requests are welcome.

## Licence

The website's code is under [Creative Commons Attribution-NonCommercial 4.0](LICENSE) (CC BY-NC 4.0), the same licence as the
Glid app. In plain words:

| You can | You can't |
| --- | --- |
| Read, run and learn from the code | Sell it, or sell a site built from it |
| Copy it, change it and share your changes | Offer it, or a version of it, as a paid product or service |
| Use it for personal, educational and non-profit projects | Remove the credit, or suggest that we endorse what you made |

Credit the project, link to the licence and say what you changed. The Glid name and logo, the original images and video, and
the site's copy are not covered: all rights in them are reserved by STUD LONDON LTD, and a fork must use its own. Third-party
assets keep their own licences (see Credits).

### Commercial licensing

Want to use this code in something you sell, or in a paid service? That needs a separate licence, and we are open to talking
about it. Email **hello@stud.house** with a few lines on what you have in mind.

## Credits

- The 3D model is based on ["IPhone 15 Pro"](https://sketchfab.com/3d-models/iphone-15-pro-9e045e469d514fea9dda2ccd161f5fa3)
  by [Sketcher](https://sketchfab.com/jnanbr07), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  See the [model attribution](public/img/iphone_15/license.txt).
- Geist Mono by Vercel, in collaboration with basement.studio, is licensed under the
  [SIL Open Font License 1.1](assets/fonts/OFL.txt).
