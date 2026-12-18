# Glid Preview Engine

Independent copy of the Glid Preview Engine, originally extracted from glid.cash.
Mounted at `/preview-engine` as a separate static document. It shares no runtime
styles, components, fonts, images or phone-model files with the marketing site.
Scenes and Settings features have been removed; the remaining controls and PNG
export retain the original behaviour. Adjustments last for the current session.

From the repository root, `npm run build:preview-engine` builds this folder into
`public/preview-engine`. This also runs automatically before dev, build and generate.
After editing this tool during development, rebuild it and refresh the browser.

Code follows the repository's CC BY-NC 4.0 licence. Glid branding and the default
screen image remain reserved by STUD LONDON LTD.

Credits:

- The model is based on [IPhone 15 Pro by Sketcher](https://sketchfab.com/3d-models/iphone-15-pro-9e045e469d514fea9dda2ccd161f5fa3),
  licensed CC BY 4.0. Attribution is included in `public/img/iphone_15/license.txt`.
- Geist Mono by Vercel and basement.studio is licensed under SIL OFL 1.1,
  included in `assets/fonts/OFL.txt`.
