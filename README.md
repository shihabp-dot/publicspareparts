# Public Spare Parts Shop — Website

A mobile-friendly one-page website: shop photo background, product list, animated staff contact cards, and background music.

## Files
```
index.html          -> the website
style.css           -> all styling/animations
script.js           -> staff data + interactions (edit staff info here)
assets/images/shop  -> shop background photos
assets/images/staff -> staff photos
assets/audio/song.mp3 -> background music
```

## How to put this on GitHub Pages (free hosting)

1. Go to https://github.com and sign in (or create a free account).
2. Click the **+** icon (top right) → **New repository**.
3. Name it anything, e.g. `public-spare-parts` → set it to **Public** → click **Create repository**.
4. On the new repo page, click **"uploading an existing file"** (or **Add file → Upload files**).
5. Drag and drop **all the files and folders** from this website package (keep the `assets` folder structure as-is).
6. Scroll down and click **Commit changes**.
7. Go to the repo's **Settings** tab → **Pages** (left sidebar).
8. Under **Branch**, choose `main` and folder `/ (root)` → click **Save**.
9. Wait about a minute, then refresh the page — it will show your live link, e.g.
   `https://yourusername.github.io/public-spare-parts/`

That's it — share that link with anyone, it works great on phones.

## Editing staff details later
Open `script.js` and edit the `STAFF` list near the top — change `name`, `phone`, `mail`, `web`, or `photo` (put a new photo file inside `assets/images/staff/` and point to it). Leave `mail`, `web` or `photo` as `null` if not available.

## Editing shop photos
Replace the files inside `assets/images/shop/` with new photos (keep the same filenames, or update the references in `index.html`).

## Changing the background music
Replace `assets/audio/song.mp3` with a different mp3 file of the same name — or edit the `src` on the `<audio>` tag in `index.html`.
