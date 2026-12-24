# The Goose Broke Christmas 🪿🎄

A tiny pixel-art Christmas card you can play. Santa's reindeer budget got cut, a goose joined the team, and now the greeting is in pieces.

**[Play it in your browser](https://khosla.dev/xmas)**

![Santa drops a perfect gift, the goose grows huge and honks presents into every chimney, then the disco moon comes out](preview.gif)

## How to play

| Do this | Get this |
| --- | --- |
| Tap, click or press Space | Drop a present. Aim for the chimney when its arrow turns green. |
| Drop it dead center | PERFECT! Counts as two golden eggs. |
| Collect the three golden eggs above the goose | **GOOSE MODE.** Tap like mad: every gift finds a chimney. |
| Click the goose or press H | HONK. |
| Click the moon or Santa | Opinions. |
| Hit a snowman or a cat | See for yourself. |
| Tap the sky in the finale | Fireworks |

Every gift makes a kid happy: one pops out of the chimney, the rest go wild in the windows, then they run outside and chase the sleigh.

Play in English, Dansk, Svenska, Norsk, Nederlands, Deutsch, Français or हिन्दी. The game picks your browser's language, the button on the left changes it, and links work too: [`?lang=da`](https://khosla.dev/xmas?lang=da).

Do nothing and the goose drives. It loops on its own, so it works as a holiday screen too.

## Let the goose loose in Pi Roam

Got [Pi Roam](https://pi.dev/roam)? Paste this to Pi:

```text
Make a widget from this file, exactly as it is, and open it for me:
https://raw.githubusercontent.com/gvkhosla/goose-broke-christmas/main/index.html
```

The goose moves in next to your chat. Everyone who opens the widget adds to one shared gift count, so get your team on it.

Then make it yours. Try asking Pi:

- "Put our team's names in the thank-you lines from the houses."
- "Swap the corgi for my cat. She is orange and judgmental."
- "Make the goose worse."

## How it works

One file, [`index.html`](index.html). No build, no dependencies, no image or audio files in the game: the sprites, the pixel font and the chiptune carols (public-domain tunes) are all drawn and played by the code.

`tools/record.sh` renders the [greeting video](videos/merry-christmas.mp4), the gameplay video ([wide](videos/goose-mode.mp4), [tall](videos/goose-mode-phone.mp4)) and the link preview. It needs Node, ffmpeg and [agent-browser](https://github.com/vercel-labs/agent-browser).

## Made with Pi

Built in conversation with [Pi](https://pi.dev) in Pi Roam, by [Earendil](https://earendil.com). Thank you, Pi, for making this so much fun to make.

## License

[MIT](LICENSE). Remix it, share it, put your own goose in it.

Merry Christmas and happy holidays, everyone!

Made by [@geetkhosla](https://x.com/geetkhosla)
