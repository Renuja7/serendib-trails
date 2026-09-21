SERENDIB TRAILS - PHOTO GUIDE
=============================

This folder already contains 76 ORIGINAL ILLUSTRATED PLACEHOLDER images (drawn for this
project - not photographs), so every image slot on the site is filled from day one.
To use a real photo, save it with the SAME file name and overwrite the placeholder.
See PHOTO-CHECKLIST.txt (project root) for what to find, and run `npm run photos:status`.
If a file is ever missing, the site falls back to a green/gold gradient.

  og.jpg   social-sharing preview image (1200 x 630) used when the site is shared
           on WhatsApp, Facebook, etc. Replace it with your best hero photo.

Rules
-----
* Use photos you took yourself or have a licence to use (your own, or a free-to-use
  source whose licence you have read). Do not copy photos from other tourism sites.
* Format: .jpg   Size: 1600-2400 px wide is plenty   File size: under about 500 KB
  (compress with squoosh.app or similar).
* File names are lowercase, exactly as listed below. Restart `npm run dev` if a new
  photo does not appear.

HOME PAGE SLIDESHOW  (public/images/hero/)
  sigiriya.jpg   ella.jpg   mirissa.jpg   yala.jpg   galle.jpg      (landscape, 16:9)

DESTINATIONS  (public/images/destinations/)
  Main photo:      colombo.jpg  jaffna.jpg  sigiriya.jpg  kandy.jpg
                   ella.jpg  yala.jpg  mirissa.jpg  galle.jpg
  Gallery photos:  <slug>-2.jpg  <slug>-3.jpg  <slug>-4.jpg
                   e.g. ella-2.jpg, ella-3.jpg, ella-4.jpg

EXPERIENCES  (public/images/experiences/)
  wildlife.jpg  beaches.jpg  heritage.jpg  adventure.jpg
  food.jpg  wellness.jpg  tea-country.jpg  local-culture.jpg

TRAVEL STORIES  (public/images/stories/)
  quiet-corners.jpg  slow-train.jpg  rice-curry.jpg
  sunrise-rock.jpg  whales-waves.jpg  tea-country-notes.jpg

STAYS  (public/images/stays/)     <destination>-<tier>.jpg
  e.g. ella-budget.jpg  ella-comfort.jpg  ella-luxury.jpg
  (tiers: budget, comfort, luxury - one of each for all 8 destinations)

Using hosted images instead (Cloudinary, etc.)
----------------------------------------------
Open the data file (lib/data/destinations.ts, experiences.ts, stories.ts) and replace
a path with the full https:// address. The hosts allowed by default are
res.cloudinary.com and images.unsplash.com - add others in next.config.mjs.
Do not put large videos in this repository; host them elsewhere and embed them.
