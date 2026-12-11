# aldhahab.me

Two websites served from one domain with GitHub Pages.

| URL | Folder | What it is |
|---|---|---|
| `aldhahab.me` | `/` (`index.html`) | Landing page: choose Portfolio or Services |
| `aldhahab.me/portfolio` | `portfolio/` | Personal engineering portfolio and project write-ups |
| `aldhahab.me/services` | `services/` | Digital, AI, IT, hardware & automotive electronics services |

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
│   ├── contact/        # aldhahab.me/services/contact: client request form
│   └── assets/         # logo + favicon
├── _brand/             # source logo / palette files (not published)
├── _documents/         # services catalog LaTeX + PDF (not published)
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

## Services catalog PDF

The services catalog is kept private in `_documents/` (not on the website)
and is built from LaTeX:

```sh
cd _documents
tectonic aldhahab-services-catalog.tex        # https://tectonic-typesetting.github.io
# or, with TeX Live installed:
latexmk -pdf aldhahab-services-catalog.tex && latexmk -c
```

Tectonic is a single download with no install; TeX Live on Ubuntu is
`sudo apt install texlive-latex-extra texlive-fonts-recommended latexmk`.
The web page uses shorter, plain-language wording; when a service is added or
removed, update both `services/index.html` and the catalog.

## Contact form

`services/contact/` posts to [FormSubmit](https://formsubmit.co), which emails each
request to salwan.aldhahab@gmail.com (no account or server needed).
The very first submission sends an activation email to that address; click
**Activate Form** in it once, and every later request arrives directly.
