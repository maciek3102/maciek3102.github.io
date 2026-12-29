# My link page

A tiny static "all my links" page for GitHub Pages. No build step, no dependencies.

## Files

| File | What it is | Do I edit it? |
| --- | --- | --- |
| `config.js` | Name, tagline, avatar, theme, and the grouped links | **Yes — only this** |
| `index.html` | The page itself (layout, styling, toggle, rendering) | No need |
| `icons.js` | Built-in brand icon shapes | No need |

## Adding / changing links

Links are organized into sections (`groups`). Open `config.js`:

```js
{
  title: "Socials",
  links: [
    { label: "YouTube", url: "https://www.youtube.com/@Uncatalogued_Studio", icon: "youtube" },
    ...
  ],
},
```

- **Add** a link: copy a `{ ... }` line inside a section, change `label` and `url`.
- **Remove** a link: delete its line.
- **Reorder**: move lines around (it's a 2-column grid, so order goes left→right).
- **Add / rename a section**: copy a whole `{ title, links }` block or change `title`
  (`title: ""` gives a section with no heading).
- **`icon`** is optional: left out, it's guessed from the URL. Or use a built-in name
  (`github`, `instagram`, `youtube`, `twitch`, `roblox`, `modrinth`, `curseforge`, `mail`, …),
  an emoji (`"🎮"`), or an image file next to `config.js` (`"avatar.jpg"`).

Other settings at the top of `config.js`:

- `name` — heading and browser tab title
- `tagline` — line under your name (`""` hides it)
- `avatar` — path to an image; empty = your initials in a gradient circle
- `theme` — starting theme: `"auto"`, `"light"` or `"dark"`
- `footer` — small text at the bottom (`""` hides it)

## Theme toggle

The round button in the top-right corner switches between dark and light mode.
The page picks its starting theme from `theme` (or the visitor's system when `"auto"`),
and once a visitor clicks the button their choice is remembered in their browser
(`localStorage`, key `linkpage-theme`).

## Preview locally

Double-click `index.html` — it opens in your browser exactly like the real page.

## Publishing on GitHub Pages

1. Create a public GitHub repo named **`<your-username>.github.io`**.
2. In this folder, point git at it and push:

   ```
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git add .
   git commit -m "Add link page"
   git push -u origin master
   ```

3. For a repo named `<your-username>.github.io`, Pages is enabled automatically
   and the site appears at `https://<your-username>.github.io`.
   (If not, go to repo **Settings → Pages** and set Source to the `master` branch, `/ (root)`.)
