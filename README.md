# UC Human Power website

A static website for the University of Canterbury Human Power Club. It's plain HTML, CSS and JavaScript, with no build step, and it's laid out the same way as lucahawtin.com.

## What's where

| File or folder | What it is |
| --- | --- |
| `index.html` | Home page |
| `vehicles.html` | Maroro, Mako, Kākahi and the 2027 boat |
| `sponsors.html` | Sponsorship info, and partner logos once there are sponsors |
| `team.html` | How to join (the 2027 team structure is off the page for now) |
| `contact.html` | Contact details and form |
| `404.html` | "Page not found" page |
| `css/style.css` | All the styles, shared by every page |
| `js/main.js` | Menu, fade-ins, contact form and draft notes (every page) |
| `js/sponsors.js` | **Sponsor list** and tiers (home and sponsors pages) |
| `js/team.js` | **Team list** (not shown on the site for now) |
| `js/spin.js` | Drag-to-rotate Maroro, Mako and Kākahi renders (vehicles page) |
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

While `SPONSORS` is empty, the sponsor logo sections stay hidden: the partner strip on the home page, and the tier sections and thank-you line on the sponsors page. The sponsors page then just shows how to partner with us. Add the first sponsor and they all appear.

**Change the team.** Edit `TEAM` in `js/team.js`. To show a team lead, set `lead: "Name"` on that team.

**Team structure (off for now).** The 2027 team structure was taken off the Team page in December 2026. To bring it back, paste this into `team.html` just above `<section class="section section--alt" id="join">`, and add `<script src="js/team.js" defer></script>` above the `main.js` script tag at the bottom:

```html
<section class="section">
  <div class="inner">
    <div class="head reveal">
      <span class="eyebrow">2027 team structure</span>
      <h2>Two teams, one record</h2>
      <p><span id="team-count">13</span> students across two final-year project teams, chasing the human-powered water speed record. Roles can change over the year as the project needs.</p>
    </div>
    <div class="org reveal" id="org"></div>
  </div>
</section>
```

**Home page vehicle links.** Each vehicle in the home page render links to its section on `vehicles.html`. If you swap in a new render, update each link's `--x`, `--y` and `--w` in `index.html`: the vehicle's left edge, top edge and width, as a percentage of the image.

**Drag-to-rotate renders (Maroro, Mako and Kākahi).** Each sits at the top of its vehicle's section on `vehicles.html`. The frames come from 360° turntable renders (SolidWorks, 100 frames, black background):

- Maroro: `assets/images/maroro-spin/` (`maroro-000.webp` to `maroro-099.webp`, 2160×960), from `CAD/Maroro.mp4`
- Mako: `assets/images/mako-spin/` (`mako-000.webp` to `mako-099.webp`, 2160×960), from `CAD/Mako.mp4`
- Kākahi: `assets/images/kakahi-spin/` (`kakahi-000.webp` to `kakahi-099.webp`, 1080×480), from `CAD/Kakahi STL good.mp4`

To use a new render, replace the frames with the same names. If the frame count changes, update `data-frames` on that vehicle's `<figure data-spin>` in `vehicles.html`. `data-start` is the frame it shows first. Keep the frames at a 9:4 shape (for example 2160×960) so they fill the viewer.

**Draft notes.** They're off on the live site. To review the site with the yellow highlights and placeholders showing, set `DRAFT_NOTES = true` in `js/main.js` (do this locally, without pushing). Placeholders are marked with `data-placeholder` and stay hidden while draft notes are off.

**Make the contact form send email.** Get a free access key from web3forms.com using the club's email address. Paste it into `WEB3FORMS_KEY` in `js/main.js`. Until there's a key, the form opens the visitor's own email app instead.

## Before launch

- [x] Club email address: `uchumanpowered@gmail.com` for now. To change it, replace it in every page's footer and on `contact.html`
- [x] LinkedIn link
- [ ] Facebook link, or remove that button
- [ ] Web3Forms key
- [ ] Sponsorship prospectus PDF for the "Download prospectus" button on `sponsors.html`
- [x] Kākahi photos
- [ ] Team leads once they're chosen
- [x] `DRAFT_NOTES = false`
- [x] Web address: uchumanpower.com (canonical links, link previews, `sitemap.xml` and `CNAME` are set up)

## Where it's published

- **Live site:** https://uchumanpower.com (www.uchumanpower.com redirects to it)
- **GitHub repo:** https://github.com/UChumanpower/uchumanpower.github.io, owned by the club's `UChumanpower` account. `LucaHawtin` has write access as a collaborator.
- **Hosting:** GitHub Pages publishes the `main` branch automatically. Any change pushed to `main` is live within a minute or two.
- **Domain:** bought through Namecheap. Its DNS has four A records for `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a CNAME record for `www` pointing to `uchumanpower.github.io`. The `CNAME` file in this folder tells GitHub which domain to use, so don't delete it.

To update the site, edit the files here and push them to the repo, using GitHub Desktop or `git push`. You can also edit a file directly on github.com and commit it.
