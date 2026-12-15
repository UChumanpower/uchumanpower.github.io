# UC Human Power website

A static website for the University of Canterbury Human Power Club. It's plain HTML, CSS and JavaScript, with no build step, and it's laid out the same way as lucahawtin.com.

## What's where

| File or folder | What it is |
| --- | --- |
| `index.html` | Home page |
| `vehicles.html` | Maroro, Mako, Kākahi and the 2027 boat |
| `sponsors.html` | Sponsor tiers, benefits table and partner logos |
| `team.html` | 2027 team structure and how to join |
| `contact.html` | Contact details and form |
| `404.html` | "Page not found" page |
| `css/style.css` | All the styles, shared by every page |
| `js/main.js` | Menu, fade-ins, contact form and draft notes (every page) |
| `js/sponsors.js` | **Sponsor list**, tiers and benefits (home and sponsors pages) |
| `js/team.js` | **Team list** (team page) |
| `assets/logo.svg` | Logo for dark backgrounds (`logo-light.svg` is for light ones) |
| `assets/images/` | Photos and renders |
| `assets/icons/` | Favicons |
| `assets/fonts/` | Archivo display font, self-hosted (SIL Open Font Licence) |

The nav and footer are copied into each page. If you change one, change it in all six HTML files.

## Preview it

Double-click `index.html` to open it in your browser. Every page works straight from the folder.

## Common edits

**Add a sponsor.** Put the logo in `assets/sponsors/` (a transparent PNG or SVG works best). Then add one line to `SPONSORS` in `js/sponsors.js`:

```js
{ name: "Example Ltd", tier: "gold", logo: "assets/sponsors/example.svg", url: "https://example.com" },
```

The tier can be `principal`, `platinum`, `gold`, `silver`, `bronze` or `supporters`. The sponsor shows up in the right place on the sponsors page, and on the home page too if it's Principal or Platinum.

**Change the team.** Edit `TEAM` in `js/team.js`. To show a team lead, set `lead: "Name"` on that team.

**Draft notes.** They're off on the live site. To review the site with the yellow highlights and placeholders showing, set `DRAFT_NOTES = true` in `js/main.js` (do this locally, without pushing). Placeholders are marked with `data-placeholder` and stay hidden while draft notes are off.

**Make the contact form send email.** Get a free access key from web3forms.com using the club's email address. Paste it into `WEB3FORMS_KEY` in `js/main.js`. Until there's a key, the form opens the visitor's own email app instead.

## Before launch

- [x] Club email address: `uchumanpowered@gmail.com` for now. To change it, replace it in every page's footer and on `contact.html`
- [x] LinkedIn link
- [ ] Facebook link, or remove that button
- [ ] Web3Forms key
- [ ] Sponsorship prospectus PDF for the "Download prospectus" button on `sponsors.html`
- [ ] Club sign-off on the sponsor tiers and benefits table
- [ ] Kākahi photos, and team leads once they're chosen
- [x] `DRAFT_NOTES = false`
- [x] Web address: uchumanpower.com (canonical links, link previews, `sitemap.xml` and `CNAME` are set up)

## Where it's published

- **Live site:** https://uchumanpower.com (www.uchumanpower.com redirects to it)
- **GitHub repo:** https://github.com/UChumanpower/uchumanpower.github.io, owned by the club's `UChumanpower` account. `LucaHawtin` has write access as a collaborator.
- **Hosting:** GitHub Pages publishes the `main` branch automatically. Any change pushed to `main` is live within a minute or two.
- **Domain:** bought through Namecheap. Its DNS has four A records for `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a CNAME record for `www` pointing to `uchumanpower.github.io`. The `CNAME` file in this folder tells GitHub which domain to use, so don't delete it.

To update the site, edit the files here and push them to the repo, using GitHub Desktop or `git push`. You can also edit a file directly on github.com and commit it.
