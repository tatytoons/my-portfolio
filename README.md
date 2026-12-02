# desktop-site

A "desktop" style personal site built with React + Vite. Icon buttons open draggable popup windows.
All text and icons are placeholders.

## run it

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
./run              # start the local dev server
npm run dev        # equivalent command
npm run build      # outputs the static site to dist/
npm run preview    # try the built site locally
```

The executable `run` script prefers the project's Node.js 24.22.0 installation
at `~/.local/share/tatywebsite/node-v24.22.0/bin`, then starts the Vite dev server.

## host it statically (now)

Upload the contents of `dist/` to any static host (Netlify drop, Cloudflare Pages, S3, a plain web server).
The build uses relative paths (`base: './'` in `vite.config.js`), so it works from any folder or subpath.

## publish on GitHub Pages

Create the GitHub repository, push this project to its `main` branch, then in the
repository go to Settings > Pages and set the source to **GitHub Actions**. The
included workflow (`.github/workflows/deploy.yml`) builds and publishes on every
push to `main`; the site is served from the repository's GitHub Pages URL.
The portfolio's 163 MB video is stored with Git LFS. Install Git LFS and run
`git lfs install` before staging the project; the Pages workflow downloads the
video when it builds. Git LFS storage and bandwidth quotas may apply.
To use your own domain, add it under Settings > Pages and put a `CNAME` file containing the domain in `public/`.

The illustrated résumé is at `resume.html`; its downloadable one-page PDF lives
in `public/tatyana-field-notes-resume.pdf`. The public copy keeps email and
LinkedIn contact details and omits the location line.

## where things are

| file | what it does |
| --- | --- |
| `src/windows.jsx` | the icons and popup contents, edit text here or add a new entry |
| `src/components/Icons.jsx` | placeholder SVG icons, one per window id |
| `src/components/Window.jsx` | the popup: title bar, drag, close |
| `src/App.jsx` | opens, closes, focuses and stacks windows, dark mode, Esc to close |
| `src/ResumePage.jsx` | illustrated field-notes résumé page |
| `src/styles.css` | all styling and colors (variables at the top) |

## using your own icon art

Put images in `public/` (for example `public/icons/about.png`) and in `src/components/DesktopIcon.jsx`
swap `<Icon name={id} />` for `<img src={`./icons/${id}.png`} alt="" />`.
