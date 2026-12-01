# glid.cash

Website for Glid, a simple, beautifully designed open-code, non-custodial Bitcoin wallet for iOS (in beta on TestFlight).

Nuxt 3 · Lenis · @nuxt/fonts (Geist Mono)

```bash
npm install
npm run dev       # http://localhost:3000
npm run generate  # static build in .output/public
```

Lenis is available anywhere as `useNuxtApp().$lenis`.

Google tracking (`GTM-NLQTRHVK`) is included in production builds and disabled in
local development. Set `NUXT_PUBLIC_ENABLE_GTAG=true` or `false` before running
Nuxt to override this (for static hosting, set it before `npm run generate`).
Analytics destinations are configured in Google's tag interface.

## SEO

Page metadata and structured data are defined in `utils/seo.js` and applied with
`usePageSeo`. The homepage describes the app, the FAQs schema uses the displayed
answers, and every page references the shared website and publisher entities.
Public discovery files are `public/robots.txt`, `public/sitemap.xml` and
`public/llms.txt`. Keep all three aligned with new pages and product changes.

Run `npm run build && npm run check:seo` to check the generated HTML and discovery
files. After deployment, verify the live URLs and use Search Console to monitor
indexing; these local checks do not establish search rankings or rich results.

## License

The website code is licensed under Creative Commons Attribution-NonCommercial 4.0
(CC BY-NC 4.0), the same licence as the Glid iPhone app: reuse requires
attribution and is limited to non-commercial purposes. See [LICENSE](LICENSE).
Original images, video and Glid branding (the name, the logo and the site's copy)
are not covered by the code licence; all rights to those assets are reserved by
STUD LONDON LTD, and a fork must use its own. Third-party assets retain their own
licences, as listed below.

The Glid iPhone app is a separate project under the same licence. Its code is
public for inspection and auditing, with reuse subject to
attribution and non-commercial terms. The app licence excludes the Glid name and
logo; forks must use another name and logo. Third-party app components retain
their own licences.

## Credits

- The 3D model is based on ["IPhone 15 Pro"](https://sketchfab.com/3d-models/iphone-15-pro-9e045e469d514fea9dda2ccd161f5fa3)
  by [Sketcher](https://sketchfab.com/jnanbr07), licensed under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  See the [model attribution](public/img/iphone_15/license.txt).
- Geist Mono by Vercel, in collaboration with basement.studio, is licensed
  under the [SIL Open Font License 1.1](assets/fonts/OFL.txt).
