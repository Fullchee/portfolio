# Buttons and the phone menu come from groundwork

The buttons and the phone menu come from the public [`groundwork`](https://github.com/Fullchee/groundwork) package, which the owner's other web apps use too. The owner chose this on 2026-12-29, so that all apps share one look and one fix reaches each of them. This site sets only its colors and fonts, in `styles/globals.css`.

## Considered options

- **Keep the site's own buttons**: this adds no packages, but each fix is made once per app.

## Consequences

- groundwork's shapes win. For example, button corners are 3px, not 6px.
- To change a shape, release a new groundwork tag, then run `bun add github:Fullchee/groundwork#<tag>` here.
- The colors use shadcn's names, such as `background` and `foreground`.
- Launch and GitHub stay links. They take groundwork's button classes through `buttonVariants`.
