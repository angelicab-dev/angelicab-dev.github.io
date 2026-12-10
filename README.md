# Angelica Billiones – Portfolio

A plain HTML, CSS and JavaScript website. No frameworks, no build step, no installs.

## Folder structure

```
portfolio/
├── index.html          All page content (text, sections, projects)
├── css/style.css       All styling, layout and responsive rules
├── js/script.js        Interactive behaviour (mobile menu)
├── assets/
│   ├── images/         Hero background, profile photo, project images, footer signature
│   ├── icons/          LinkedIn and GitHub icons
│   ├── fonts/          Font files used by the site
│   └── favicon.png     Browser tab icon
└── README.md
```

## Open the site locally

Double-click `index.html`, or in VS Code right-click it and choose "Open with Live Server"
(optional extension) or "Reveal in File Explorer" and open it in your browser.
Refresh the browser after saving changes.

## Update text and images

- **Text:** open `index.html`, find the section by its comment (for example `<!-- ===== ABOUT ME ===== -->`) and edit the text.
- **Images:** put the new file in `assets/images/`, then change the `src` of the matching `<img>` and write a short description in its `alt` text.
- **Links:** search `index.html` for `TODO` – these are the LinkedIn/GitHub links, the email address for the contact form, and the social-sharing URLs that you need to fill in.

## Change colours and fonts

Open `css/style.css`. Everything reusable is at the top in the `:root { ... }` block:
`--color-primary`, `--color-secondary`, `--font-ui`, `--radius-small`, and so on.
Change a value there and it updates everywhere.

**Heading font:** the mockup uses "The Seasons", a paid font that is not included. Headings currently fall back to a serif font. If you own the font, put the files in `assets/fonts/` and uncomment the `@font-face` block near the top of `style.css`.

## Add a new project

1. In `index.html`, find `<!-- PROJECT LIST -->` in the Work section.
2. Copy an entire `<article class="project-card"> ... </article>` block.
3. Paste it after the last project and edit the image, title, description and tags (comments show where).
4. Save. The grid places it automatically and no CSS or JavaScript changes are needed.

To make a tag, add or remove a `<li class="tag">Name</li>` line. To link a project, wrap its title or image in `<a href="https://...">`.

## Change the interactive behaviour

`js/script.js` only controls the mobile menu (Menu button opens/closes the links; Escape or choosing a link closes it).
The breakpoint where the menu collapses is `@media (max-width: 760px)` at the bottom of `style.css`.

## Publish with GitHub Pages

1. Push this folder's contents to a GitHub repository so `index.html` is at the repository root.
2. On GitHub: **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
3. After a minute your site is live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.
4. Update the `og:url`, `og:image` and `twitter:image` addresses in the `<head>` of `index.html` to that address.
5. To publish later changes: `git add .`, `git commit -m "Update site"`, `git push`.

All file paths are relative, so the site works inside a repository subfolder.
