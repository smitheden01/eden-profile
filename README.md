# Eden Smith portfolio

Plain HTML and CSS, no build step. Designed by Eden: navy grain, Cormorant + Jost, cream and yellow.

```
index.html            Home (from Eden's home.html design)
about.html            About (from Eden's about.html design)
styles.css            Styles for the case study pages (colours and fonts at the top)
work/*.html           Four case studies
images/grain.png      The grain texture behind every page
images/home/          Home cards and the About photo
images/graphics/      Marquee posters and logos
images/<project>/     Case study images and videos
favicon.svg           Yellow sparkle tab icon
404.html              "This page wandered off" (Netlify uses it automatically)
resume.pdf            Your resume
```

## Still to fill in
- index.html: the "Result:" line on each card is a draft. Edit it in your own words.

To swap a placeholder for a photo, replace the `<div data-picture-slot ...>...</div>`
with an image, for example:
`<img src="images/cast/prince.jpg" alt="Prince the cat" style="aspect-ratio: 1 / 1; width: 100%; object-fit: cover; border-radius: 10px">`

## Updating the live site
GitHub → your repository → Add file → Upload files → drag in the changed files and folders → Commit.
Netlify republishes in about a minute. Files you no longer need (like the old cursor.js and star.svg)
can be deleted in GitHub: open the file, click the ⋯ menu, and choose Delete file.
