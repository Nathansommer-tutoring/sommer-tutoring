# sommer-tutoring
Sommer tutoring website, live at sommer-tutoring.com.

The whole site is one page, `index.html`. There is no build step: edit the file, and once the change is merged into `main`, GitHub Pages publishes it.

- `index.html`: the page, with its styles and scripts
- `favicon.svg` and `apple-touch-icon.png`: the browser tab and home screen icons
- `share.png`: the picture shown when someone shares the link
- `CNAME` and `_config.yml`: the domain and publishing settings, so leave these as they are

`new-site/` is a backup of the previous green design, and `assets/` holds its built files. The live page doesn't use either one. Don't run `npm run release` in `new-site/` unless you want the old design back, because it overwrites the live page.
