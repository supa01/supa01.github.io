# supa01.github.io

My portfolio, live at **https://supa01.github.io**.

Plain HTML, CSS and JavaScript: no build step. Edit `index.html`, push, and GitHub Pages updates in a minute or so.

When you change `style.css` or `main.js`, bump the `?v=` number on their links in `index.html`.
Browsers keep those files for 10 minutes, and without a new number they mix the new page with the old files.

- `index.html`: the page and all its text
- `style.css`: the look
- `main.js`: the Offend chat replay at the top, and the live Discord cards
- `assets/`: Kerosene icon and demo screenshot
- `assets/icons/`: icons (see credits below)

## Live Discord status

The Discord cards show your real avatar, status (online / idle / dnd) and what you're playing through
[Lanyard](https://github.com/Phineas/lanyard). It only works for an account that has joined the
Lanyard Discord server (discord.gg/lanyard). Until then the cards still work: they show the text from
`index.html` and link to your profiles.

## Icon credits

- Brand logos (Lua, Roblox Studio, OpenJDK, JavaScript, Cloudflare Workers, Discord, GitHub): [Simple Icons](https://simpleicons.org) 16.41.0, CC0.
- Everything else: [Lucide](https://lucide.dev) 1.94.0, ISC licence.

The icons are tinted with CSS masks, so they only show up when the site is served over http(s), not opened as a file.
