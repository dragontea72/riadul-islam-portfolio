# Personal Academic Website — Riadul Islam Rabbi

## Files

```
index.html      structure and all content (the text you edit)
style.css       all styling
script.js       scroll highlighting, mobile menu, back-to-top
assets/         your images and CV go here
```

## Run it in VS Code

1. Open this folder in VS Code (`File → Open Folder`).
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.

The page reloads automatically every time you save. Without Live Server you can
also just double-click `index.html` — it opens straight in a browser.

## Add to `assets/`

| File | What it is | Size |
|---|---|---|
| `hero.jpg` | wide banner behind your name | 1920×1080 or larger |
| `profile.jpg` | sidebar circle | square, 400×400 |
| `portrait.jpg` | About section photo | 4:5 portrait, 800×1000 |
| `CV_Riadul_Islam_Rabbi.pdf` | your CV | — |

Missing images fall back to a grey placeholder, so nothing breaks while you
collect them.

## What to fill in

- Every `[bracketed]` string in `index.html` is a placeholder. Search for `[`
  to find them all. Start with the hero role and affiliation lines.
- Replace the five `YOURID` strings in the social links and the ORCID number
  `0000-0000-0000-0000`.
- Replace `you@example.com` and `github.com/[username]` in the Contact section.

## Common edits

**Change the accent colour** — one line at the top of `style.css`:

```css
--accent:#2E9BF0;
```

**Add a publication** — copy an `<article class="pub">` block inside the right
group in `index.html` and change the `<span class="id">` label (J4, C3, B2…).

**Add a project** — copy an `<article class="project">` block.

**Remove a section** — delete the `<section>` block and its matching `<li>` in
the sidebar `<ul class="nav">`. The scroll highlighting adjusts on its own.

## Publish free on GitHub Pages

1. Create a repository named `yourusername.github.io`.
2. Upload these files to the root of that repository.
3. Wait a minute — the site is live at `https://yourusername.github.io`.
