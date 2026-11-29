# RPGGen Web Directory

This is a static web directory of tabletop role-playing game content generation websites.

It's built using TypeScript and Svelte.

To get started with development, run `npm i` and then `npm run dev`.

## Maintaining the directory

Each site in `src/lib/entries.ts` lists its individually addressable tools. Larger catalogs live in `src/lib/tools/`. Keep query strings and fragments that select a particular tool. When several tools share a single page, the site link covers them. For community platforms, link the editor and the public catalog.
