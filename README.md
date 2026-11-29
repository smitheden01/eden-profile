# Eden Smith portfolio

Plain HTML and CSS. No build step and nothing to install.

```
index.html            Home: hero, work, skills, about, contact
styles.css            All styling. Colors and fonts are at the top under "Tokens"
cursor.js             The custom yarn cursor
star.svg              Your star-on-a-skateboard character
favicon.svg           Browser tab icon (the star)
404.html              "This page skated off" page (Netlify uses it automatically)
work/gtxr.html        Case studies, one file each
work/khan-academy.html
work/diabetes-tracker.html
work/crochet.html
images/               Put your images here (create the folder)
resume.pdf            Add your resume with exactly this name
```

## Preview it

Double-click `index.html` to open it in your browser. For a better preview, open the folder in VS Code, install the "Live Server" extension, then right-click `index.html` and choose "Open with Live Server". The page reloads every time you save.

## Add your images

Your images and videos from Wix are already placed, in `images/` with a folder per project. Phone and laptop mockups were set on brand-colour backgrounds, everything was compressed (about 100 MB of originals became about 4 MB), and every image has alt text. Your resume is `resume.pdf`.


### Home page tiles (black and white until hovered)

Tiles sit in a warm sepia tone and bloom into full colour on hover. Each one currently has a placeholder phone drawn in CSS. Swap the `<div class="art">...</div>` for your image and the hover effect still works:

```html
<!-- before -->
<div class="art"><div class="device"><i></i><i></i><i></i><i></i><i></i></div></div>

<!-- after -->
<img src="images/gtxr-tile.jpg" alt="GTXR Info Hub on a phone">
```

Tiles are portrait (4:5), and the Diabetes Tracker tile is wide (21:9), so export images at about those shapes. Photos of your screens on real devices, your sketches or your workspace all look great going from black and white to colour.

### Movie poster entry and blinds

Visitors first see a movie poster. Clicking it or "Enter" (or pressing Esc) opens the blinds onto the portfolio. It shows once per browser session, and links straight to a case study skip it.

- To put your own photo on the poster, add `<img src="images/poster.jpg" alt="">` inside the `<button class="poster">` and delete the `<svg class="scene">` line. It shows slightly warm-toned and turns full colour on hover. A tall 27:40 photo works best: golden hour, outdoors, a little blurry is perfect.
- The poster text (tagline, credits, rating box) is plain HTML in `index.html`. Edit it freely.
- To test it again, open the page in a new private window. Session memory resets there.
- To remove the entry, delete the `<div class="entry">` and `<div class="blinds">` blocks and the `<script>` at the bottom of `index.html`.

### Case study images

Every grey box that says "Add image: ..." is a placeholder. Replace it with an image tag:

```html
<!-- before -->
<div class="ph">Add image: GTXR Info Hub dashboard on laptop and phone</div>

<!-- after -->
<img class="shot" src="images/gtxr-hero.jpg" alt="GTXR Info Hub dashboard on a laptop and phone">
```

In case study pages the path starts with `../`, for example `src="../images/gtxr-hero.jpg"`.

Tips:
- Export screens from Figma as PNG or JPG at 2x, then compress them at squoosh.app (aim for under 400 KB each).
- Write a real `alt` description for each image. Recruiters notice accessibility.

## Your character: the star on a skateboard

It appears on the poster (skating along the horizon), in the night sky above the footer (it rolls across when you scroll down), in the "Skate back to top" button, as the browser tab icon, and on the 404 page.

This is traced from Eden's own pencil doodle, so the wobbly lines are real. It's coloured with the site palette: mustard star, terracotta board, linen wheels. On dark backgrounds the outline switches to linen. To change the colours, edit `.sk-star`, `.sk-deck`, `.sk-wheel` and `.sk-line` in `styles.css`.

## Custom cursor

`cursor.js` swaps the mouse for a small yarn-ball dot that trails a strand of yarn. It shows a label over the poster (Enter), project tiles (View), the About tile (About) and next-project links (Next). It only runs with a mouse, so phones and tablets keep normal touch, and the trail switches off for people who prefer reduced motion.
- Change the label words in the `labels` list at the top of `cursor.js`.
- Change the colours and sizes under "Custom cursor" at the bottom of `styles.css`.
- To remove it, delete the `<script src="cursor.js">` line from each page.

## Change the look

At the top of `styles.css`:
- `--paper`, `--mist`, `--rule`, `--ink`, `--muted` are the colors (linen, oat, brown).
- `--font` is Helvetica (real Helvetica on Apple devices, Arial elsewhere). `--narrow` (Archivo) is only used for the poster credits, and `--serif` (Instrument Serif) for the poster title.
- `--chain` is the crochet chain-stitch pattern used for dividers.
- The film grain is `body::after`. Change its `opacity` to make it stronger or subtler.

## Put it online (free)

1. Make a free account at github.com and create a new repository called `portfolio`.
2. Click "uploading an existing file" and drag in everything in this folder, then commit.
3. Go to netlify.com, sign in with GitHub, choose "Add new site > Import an existing project" and pick the `portfolio` repo. Leave the build settings empty and deploy.
4. You'll get a free `something.netlify.app` URL right away.

From then on, any change you commit to GitHub goes live automatically.

## Keep edensmith.studio

In Netlify go to Domain management > Add a domain and enter `edensmith.studio`. Netlify will show you the DNS records to set.

- If the domain was bought through Wix, you can either transfer it out (Wix: Domains > Advanced > Transfer away from Wix) or keep it at Wix and change its DNS records to the ones Netlify gives you.
- Keep the Wix site running until the new one is live on your domain, then cancel the Wix plan.
