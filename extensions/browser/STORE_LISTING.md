# Chrome Web Store — submission kit

Everything the developer dashboard asks for, in the order it asks. Copy the
blocks as they are. Images are in `store-assets/`.

## 0. Before the first upload

1. **Deploy the site** so the updated `/privacy` page (it now has a "Browser
   extension" section) is live: `https://cohesive-colors.github.io/privacy/`.
2. **Developer account**: https://chrome.google.com/webstore/devconsole —
   one-time $5 fee, Google account with 2-Step Verification.
   - The publisher name shown on the listing is editable under
     *Account → Publisher name*. To keep your personal name off the listing,
     set it to "Cohesive Colors". The store still asks you to verify a contact
     email; it is not shown publicly unless you choose to.
   - Trader / non-trader declaration (EU DSA): a free extension with no
     monetisation can be declared **non-trader**, which keeps your address off
     the listing.
3. Build the package:

   ```powershell
   cd extensions/browser
   npm run zip
   ```

   Upload `release/cohesive-colors-chrome-1.0.0.zip`.

## 1. Package → Store listing

**Name** (from the manifest, max 75): `Cohesive Colors — Palette Generator`

**Summary** (from the manifest, max 132):

```
Generate cohesive colour palettes of 3 to 10 swatches, pull the palette out of any web page, and copy it as CSS, Tailwind or JSON.
```

**Description** (store minimum 1,500 characters; this one is ~2,000). Written as prose on purpose: the first version was rejected for keyword spam ("Yellow Argon") because it listed export formats, harmonies and colour spaces. Keep lists of formats and technologies out of this field:

```
Cohesive Colors makes colour palettes that already belong together, and lets you decide how many colours you need, anywhere from 3 to 10.

Most palette generators give you five random colours that never quite match. Cohesive Colors works differently: every swatch is blended with one shared key colour, the way a single light source ties a photograph together. A contrast guard keeps neighbouring colours apart, and the palette is arranged from light to dark, so the result reads as one deliberate set rather than a row of unrelated tiles.

What you can do

Generate a palette. Choose the number of swatches your project needs, pick a colour harmony or let the extension surprise you, then choose a key colour and how strongly it should pull the palette together. Lock the colours you want to keep and press Space to replace the rest.

Take the palette from a website. Open the "From page" tab on any site and the extension collects the colours that page actually uses, then reduces them to the number of swatches you ask for. One switch makes the result cohesive with your key colour, which turns a busy page into a usable palette.

Browse curated palettes. Hundreds of hand-picked palettes are built in, and you can search them by name, mood or colour code and filter them by size. Any palette can be sent to the generator to adjust it.

Save and reuse. Keep favourites in the extension, click any swatch to copy its colour code, and copy a whole palette as ready-to-paste code for your stylesheet or design system. Each palette also opens on cohesive-colors.github.io, where you can check text contrast and download an image.

Private by design

There is no account, no advertising and no tracking, and nothing is sent to a server. The page you are on is read only when you open the "From page" tab, and only that tab. Saved palettes and settings stay in your browser and are removed when you uninstall the extension.

Shortcut: Alt+Shift+C opens the popup. You can change it at chrome://extensions/shortcuts.
```

**Category**: `Tools` (alternative: `Art & Design` if offered for your region)

**Language**: English

**Graphic assets** (`store-assets/`):

| Field | File | Size |
|---|---|---|
| Store icon | `../public/icons/icon-128.png` | 128×128 |
| Screenshots (up to 5) | `screenshot-1-generate.png` … `screenshot-4-saved.png` | 1280×800 |
| Small promo tile (required) | `promo-small-440x280.png` | 440×280 |
| Marquee promo tile (optional) | `promo-marquee-1400x560.png` | 1400×560 |

**Official URL**: leave empty unless you verify the domain in Search Console.
**Homepage URL**: `https://cohesive-colors.github.io/`
**Support URL**: `https://cohesive-colors.github.io/about/` (or a GitHub issues URL)

## 2. Privacy practices tab

**Single purpose**:

```
Create colour palettes: generate cohesive palettes of 3–10 colours, extract the palette used by the current web page, and copy palettes as colour codes.
```

**Permission justifications**:

- `activeTab`:
  ```
  When the user opens the "From page" tab, the extension reads the colours used by the page in the current tab to build a palette from them. Access is limited to that tab, only after the user clicks the extension.
  ```
- `scripting`:
  ```
  Used together with activeTab to run a function in the current tab that reads computed CSS colours (background, text, border, SVG fill). It reads no text content, form data or other page data, and the result is only shown in the popup.
  ```
- `storage`:
  ```
  Stores the user's saved palettes and generator settings locally so they persist between popup openings. Nothing is synced or sent to a server.
  ```
- **Host permissions**: none requested.
- **Remote code**: `No, I am not using remote code.` (everything is bundled; no
  scripts are fetched at runtime).

**Data usage** — tick nothing in the "collects" list (the extension collects no
user data). Then tick all three certifications:

- I do not sell or transfer user data to third parties, outside of the approved use cases
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- I do not use or transfer user data to determine creditworthiness or for lending purposes

**Privacy policy URL**: `https://cohesive-colors.github.io/privacy/`

## 3. Distribution

- Visibility: **Public**
- Regions: all
- Pricing: free

Submit for review. First reviews usually take a few days; an extension with
`activeTab` + `scripting` and no host permissions is in the lightest review
bucket.

## Updates

1. Bump `version` in `package.json`.
2. `npm run zip`.
3. Dashboard → Package → **Upload new package** → submit.

## Edge Add-ons (same package)

https://partner.microsoft.com/dashboard/microsoftedge — free account. Upload the
same zip; reuse the description, screenshots and privacy answers above. Edge
asks for a 300×300 logo: `store-assets/edge-logo-300.png`.
