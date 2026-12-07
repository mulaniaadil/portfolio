# Aadil Mulani — Portfolio

A static site with no build step: `index.html`, `styles.css`, `main.js` and `data.js`.

## Sections (in order)
Welcome → About me → Projects → Product teardowns → Internships → Experiences → Competitions → Skills → Beyond work (writing + painting) → Let's connect.

## Edit content
Everything lives in **`data.js`**. Search for `TODO` to find what still needs your input:

| What | Where in `data.js` |
|---|---|
| Formspree form ID (so messages reach your inbox) | `PROFILE.formspreeId` |
| Resume PDF | put it at `assets/resume/Aadil_Mulani_Resume.pdf` |
| Substack / Medium / LinkedIn posts | `WRITING` |
| Instagram art page | `ART.handle` and `ART.href` |
| Paintings | put images in `assets/art/`, then list them in `ART.images` |
| Substack / Medium / Instagram links in the contact box | `SOCIALS` |

To add a project, teardown, internship or competition, copy an existing entry in its list and edit it.

To change the accent colour, edit `--accent` and `--accent-rgb` at the top of `styles.css`.

## Contact form (Formspree)
1. Sign up free at formspree.io and create a new form.
2. Copy the form ID: the part after `/f/` in the endpoint, e.g. `xyzabcd`.
3. Paste it into `PROFILE.formspreeId`.

Until then, the form opens the visitor's email app with the message pre-filled.

## Run locally
```
python -m http.server 5520
```

## Deploy (free)
- **Vercel / Netlify:** drag this folder in, or import the GitHub repo.
- **GitHub Pages:** push to a repo named `mulaniaadil.github.io`.
