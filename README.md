# Aadil Mulani — Portfolio

A static site with no build step: `index.html`, `styles.css`, `main.js` and `data.js`.

## Sections (in order)
Welcome → About me → Projects → Product teardowns → Internships → Experiences → Competitions → Skills → Beyond work (writing + painting) → Let's connect.

## Edit content
Everything lives in **`data.js`**. Search for `TODO` to find what still needs your input:

| What | Where in `data.js` |
|---|---|
| Medium / LinkedIn posts | `WRITING` |
| Instagram art page | `ART.handle` and `ART.href` |
| Paintings | put images in `assets/art/`, then list them in `ART.images` |
| Social links in the contact box | `SOCIALS` |

To add a project, teardown, internship or competition, copy an existing entry in its list and edit it.

To change the accent colour, edit `--accent` and `--accent-rgb` at the top of `styles.css`.

## Contact form
Messages go to Formspree form `mpprwwbp` (set in `PROFILE.formspreeId`) and are forwarded to your email.

## Run locally
```
python -m http.server 5520
```

## Deploy (free)
- **Vercel / Netlify:** drag this folder in, or import the GitHub repo.
- **GitHub Pages:** push to a repo named `mulaniaadil.github.io`.
