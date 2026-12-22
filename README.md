# discord-ctrl-l-preventer

A [Tampermonkey](https://www.tampermonkey.net/)/userscript that stops Discord from hijacking the `Ctrl+L` and `Ctrl+D` keyboard shortcuts, so the browser keeps its default behavior.

## Why

By default, Discord intercepts `Ctrl+L` to focus its own search box and `Ctrl+D` for a channel-related action. This user script blocks those shortcuts with a `capture`-phase keydown listener, letting the browser's native `Ctrl+L` (focus the address bar) and `Ctrl+D` (bookmark the page) work as usual.

## Features

- Prevents Discord from swallowing `Ctrl+L` and `Ctrl+D`.
- Runs at `document-start` so it takes effect before Discord's own handlers.
- Uses `stopImmediatePropagation` for reliable interception.
- No external dependencies, no network requests.

## Install

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. Install the script from the raw file:

   [discord-ctrl-l-preventer.user.js](https://raw.githubusercontent.com/DrScarab/discord-ctrl-l-preventer/main/discord-ctrl-l-preventer.user.js)

   or paste that URL into the Tampermonkey "Install from URL" dialog.
3. Ensure the script is enabled for `discord.com`.

## How it works

The script registers a `keydown` listener on `document` with `{ capture: true }`. When it detects `ev.ctrlKey` combined with `l` or `d`, it calls `ev.stopImmediatePropagation()`, which prevents other listeners (including Discord's) from seeing the event. The browser's default action then proceeds normally.

## Compatibility

- **Browser:** works in any browser supporting the `keydown` capture phase (Chrome, Firefox, Edge, Safari).
- **Site:** `https://discord.com/*`
- **Manager:** Tampermonkey, Greasemonkey, Violentmonkey.

## License

MITNC-1.0 © 2026 DrScarab — see [LICENSE](LICENSE).
