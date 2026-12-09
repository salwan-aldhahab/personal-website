# aldhahab.me

Two websites served from one domain with GitHub Pages.

| URL | Folder | What it is |
|---|---|---|
| `aldhahab.me` | `/` (`index.html`) | Landing page: choose Portfolio or Services |
| `aldhahab.me/portfolio` | `portfolio/` | Personal engineering portfolio and project write-ups |
| `aldhahab.me/services` | `services/` | Software & IT infrastructure services |

## Structure

```
.
├── index.html          # landing page
├── 404.html            # not-found page; forwards old pre-split links
├── assets/             # landing page only
│   ├── landing.css
│   ├── profile.jpg
│   └── brand/          # web-ready logo + favicon
├── portfolio/          # self-contained site
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── projects/       # project-1.html … project-6.html
│   └── images/
├── services/           # self-contained site
│   ├── index.html
│   ├── services.css
│   ├── services.js
│   └── assets/         # logo + favicon
├── _brand/             # source logo / palette files (not published)
└── CNAME
```

Each site only references files inside its own folder, so either can be
changed without affecting the other.

Folders starting with `_` are not published by GitHub Pages (Jekyll).

## Local preview

Folder links such as `portfolio/` need a web server:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```
