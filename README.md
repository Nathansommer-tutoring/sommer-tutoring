# sommer-tutoring
Sommer tutoring website, live at sommer-tutoring.com.

The site is seven pages that share one stylesheet and one script. There is no build step: edit a file, and once the change is merged into `main`, GitHub Pages publishes it.

- `index.html` (home), `math.html`, `about.html`, `how.html`, `price.html`, `good-to-know.html` and `contact.html`: the pages. Their addresses have no ending, like sommer-tutoring.com/price
- `site.css` and `site.js`: the styles and scripts for every page. After changing one, raise its `?v=` number in every page so visitors get the new copy
- The top menu and footer are repeated in every page, so change them in all of them, including `404.html`
- `404.html`: shown when a link is wrong
- `sitemap.xml` and `robots.txt`: help Google find the pages
- `favicon.svg` and `apple-touch-icon.png`: the browser tab and home screen icons
- `share.png`: the picture shown when someone shares the link
- `CNAME` and `_config.yml`: the domain and publishing settings, so leave these as they are

`new-site/` is a backup of the previous green design, and `assets/` holds its built files. The live site doesn't use either one. Don't run `npm run release` in `new-site/` unless you want the old design back, because it overwrites the live home page.
