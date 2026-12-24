NIRU SHAKYA — STATIC PORTFOLIO (nirushakya.com.np)
=================================================
Plain HTML, CSS and JavaScript. No database, build step or external services.

UPLOAD
1. Unzip the archive.
2. Back up whatever is currently on your hosting.
3. In cPanel File Manager (or FTP) open the document root (usually public_html).
4. Upload the CONTENTS of this folder (index.html, the other .html files, css/, js/,
   fonts/, images/, Niru_Shakya_CV.pdf, sitemap.xml, robots.txt), not the enclosing folder.
5. Visit https://nirushakya.com.np and click through every page and the Download CV button.
6. Turn on HTTPS (free SSL) in your hosting panel.
7. Optional: submit https://nirushakya.com.np/sitemap.xml in Google Search Console.
(Netlify / Cloudflare Pages: drag the folder in and attach the domain.)

LOCAL PREVIEW
Extract all files, then double-click index.html. All six tabs are bundled into
the same HTML document and switch instantly without page loads, fetch requests,
fades or animated movement. Hosted navigation retains the individual page URLs.
If JavaScript is disabled, the separate HTML pages still work normally.

FILES
index, about, projects, research, skills, contact .html   the six pages
404.html            "page not found" (set as error page in your host if supported)
css/style.css       all styling (the full colour palette is in :root at the top)
js/main.js          mobile menu, project filtering, instant single-document navigation,
                    and browser history
fonts/              Inter and Source Serif 4 (self-hosted, Latin subset)
images/             project and concept images,
                    contour pattern, favicon, og-image.jpg (social sharing card)
Niru_Shakya_CV.pdf  the CV behind every Download CV button

MAINTAIN
- Text: each of the six HTML entry pages contains six preloaded panels.
  Edit the matching data-view panel in all six HTML files for consistent content.
- New CV: replace Niru_Shakya_CV.pdf keeping the same file name.
- New project: copy an <article class="proj" ...> block in each projects panel. data-cat takes
  one or more of: hydrology, water-supply, structural, gis-ml. Update the count text.
- Real project images: save as .webp or .jpg (about 800 px wide, under 100 KB) in images/,
  and point the <img src> at them.
- Thesis figures: add inside each research panel with <figure><img ...><figcaption>...</figcaption></figure>.
- Professional profiles (LinkedIn, ORCID, Google Scholar): none were supplied, so none are
  shown. Add <li><b>LinkedIn</b><a href="URL">...</a></li> to the list in contact.html.
- Sitemap: change lastmod in sitemap.xml when you update pages.

NOTES
- The four project images are representative illustrations, not project photos (noted once in the footer).
- The email is your university address from the CV; swap it everywhere if you prefer another.
- The phone number is deliberately not published.

NAVIGATION UPDATE
After uploading, hard-refresh once (Ctrl+F5); the updated pages include
versioned CSS/JS URLs to bypass older cached navigation code.

All navigation panels are kept mounted; no server, build tool or SPA rewrite rule is needed.
