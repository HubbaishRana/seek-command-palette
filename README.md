# Seek: Search and command palette components that show exactly what matched

[![Seek demo: Command Palette](media/seek.gif)](https://motionmart.store/p/seek/command-palette)

Eight search components on one fuzzy matcher that returns the exact letters it matched, so every result inks in precisely why it was found. A ⌘K command palette with a gliding highlight and nested pages, an autocomplete with a ghost completion you accept with Tab, filter chips that fold into a "+3" counter instead of overflowing, results that visibly re-rank while a scanning light inks the matched words, a recent-searches panel whose picks type themselves in, faceted filters with live counts that roll, every search state designed (skeleton to results, "did you mean", retry), and a nav-bar search icon that stretches into the whole bar. Full combobox and listbox semantics, keyboard throughout, light and dark, reduced motion, zero dependencies.

Live demos of every component, with a colour picker: **[motionmart.store/p/seek](https://motionmart.store/p/seek)**

Comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS, Motion. Zero dependencies. MIT licensed.

## Components

| Component | What it does |
|---|---|
| [Command Palette](https://motionmart.store/p/seek/command-palette) | Opens on ⌘K with a short drop; results ink in exactly the letters that matched, the highlight glides between rows, and › commands slide in a second page. |
| [Ink Autocomplete](https://motionmart.store/p/seek/ink-autocomplete) | Suggestions rise in with the matched letters inked by a sweep, and the best match appears as a ghost completion you take with Tab. |
| [Fold Chips](https://motionmart.store/p/seek/fold-chips) | Chips that never overflow: extras tuck behind each other into a "+3" counter that fans them back out, and the result count rolls as you remove one. |
| [Scan Results](https://motionmart.store/p/seek/scan-results) | Results slide to their new rank as the query changes while a scanning light passes down the list, inking the matched words as it reaches them. |
| [Recent Searches](https://motionmart.store/p/seek/recent-searches) | Recent searches drop in one by one, removed rows close up, and a picked one types itself into the box before it runs. |
| [Facet Filters](https://motionmart.store/p/seek/facet-filters) | Every option shows how many results it would leave, and those counts roll as you filter while the grid re-flows on springs. |
| [Search States](https://motionmart.store/p/seek/search-states) | Skeletons shimmer and turn into results row by row; no results offers a "did you mean" fix; an error keeps the query and offers a retry. |
| [Spotlight Expand](https://motionmart.store/p/seek/spotlight-expand) | The search icon stretches into the whole nav bar on one spring while the links slide out of its way and suggestions drop in. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and open index.html. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

With the shadcn CLI:

```bash
npx shadcn@latest add https://motionmart.store/r/command-palette.json
```

How the matching works, step by step: [https://motionmart.store/guides/fuzzy-search-command-palette](https://motionmart.store/guides/fuzzy-search-command-palette)

## Colour

The default accent is `#ffd84a`. Set `--seek-accent` (and `--seek-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --seek-accent: #ff6b5e;
}
```

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Seek is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
