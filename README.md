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

## shared visitor notes and drawings

The leave-a-note board uses Supabase so submissions are shared across visitors
and devices. The Supabase project is not created automatically; configure it
before publishing this feature:

1. Create a Supabase project and run `supabase/setup.sql` in its SQL Editor.
2. In that SQL file, replace both instances of `owner@example.com` with the
   exact email address used for owner sign-in, then run the SQL.
3. In Supabase Authentication, create the owner user with that email and disable
   public sign-ups. The site uses email magic links for owner sign-in.
4. Configure the Supabase project's Site URL and allowed redirect URLs for the
   deployed site and local development URL (`http://localhost:5173/**`).
5. Copy `.env.example` to `.env.local`. Set the project URL, publishable/anon
   key, and the same owner email. These are Vite `VITE_` variables, so the
   project URL, publishable/anon key, and owner email are public in the built
   site. Never use a Supabase service-role/secret key in the browser.
6. Add those same three values as GitHub Actions repository secrets named
   `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_OWNER_EMAIL`. The
   deploy workflow exposes them to Vite only during the build.

The database policies allow visitors to read and add notes, but only the
configured owner email can delete notes or drawings. Drawing files are limited
to PNG and 200 KB. Existing browser-local notes are not migrated automatically.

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
