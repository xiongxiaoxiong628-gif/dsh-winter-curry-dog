# Winter curry dog

Winter skin for the [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) web UI: a snow-and-ink palette, a curry dog beside the composer that changes with the session, a dog-head brand mark, a "Winter" wordmark, and snow emoji around the frame.

![Mascot states](assets/states.png)

## What it does

- **Palette** — a document-level stylesheet of `--dsw-*` variables keyed on `body[data-ds-dark-theme]`, so it follows the built-in light / dark / system setting. Page `#f0f0f0` and `#2f2f2f`, ink text, dark-gray hairlines; the selected tab, the active workspace folder and links turn ink instead of blue.
- **Mascot** — a curry dog in `conversation.composer.dock`: sunglasses when the session is idle, a guitar while the agent runs, a tomato after an agent error, and a meal for six seconds after a run finishes. State comes from the slot's own `useSession` selector; nothing is polled.
- **Brand mark** — the whale in `sidebar.brand.mark` becomes a curry dog head (registers at priority `-1` to shadow the official mark).
- **Scenery** — twelve snowflakes and snowmen, the Winter wordmark, and a large dog at the sidebar foot, all on a `pointer-events: none` overlay layer. The sidebar list reserves a band so the big dog does not cover sessions.
- **Notices** — three transient cards in the top-right: run finished, a question waits, and an agent error.

All artwork is embedded in `client.js` as data URLs, so the skin makes no network requests and works in the desktop app (`dsh-app://app`), where Host HTTP routes are not reachable.

## Install

In the app: **Settings → Plugins → Add plugin**, then either pick this directory or paste the package name after it is published.

From a terminal:

```sh
dsh plugin --profile web add dsh-winter-curry-dog   # npm package
dsh plugin --profile web add github:xiongxiaoxiong628-gif/dsh-winter-curry-dog      # straight from GitHub
```

Restart DSH afterwards; the Client half is loaded at startup.

## Configuration

None. Toggles live in the code:

| What | Where |
| --- | --- |
| Palette | `PALETTE` in `client.js` — every entry is `{ light, dark }` |
| Mascot artwork per state | `DOG` in `client.js` |
| Mascot size | `.cds-dog` / `.cds-dog img` (34px) |
| Emoji positions | `SNOW` array (CSS text) |
| Wordmark and big dog placement | `.cds-wordmark`, `.cds-wizard`, and the `place()` effect |
| Card copy | `Notices` in `client.js` |
| Card preview | `const DEMO = false` — set `true` to cycle the three cards after load |

Artwork sources: `art/*.png` are the cutouts the embedded copies were generated from.

## Limitations

- Design tokens and slot content only: no layout changes, no wallpaper, no application icon.
- The overlay is positioned as a percentage of the window; very narrow windows hide the scenery.
- The mascot drawings are hand-drawn source art; at 34px only the silhouette and expression survive.

## License

MIT
