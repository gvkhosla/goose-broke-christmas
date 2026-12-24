# The Goose Broke Christmas 🪿🎄

A tiny pixel-art Christmas card you can play. Santa's reindeer budget got cut, a goose joined the team, and now the greeting is in pieces.

**[Play it in your browser](https://khosla.dev/mc)**

![Santa drops a perfect gift, the goose grows huge and honks presents into every chimney, then the disco moon comes out](preview.gif)

## How to play

| Do this | Get this |
| --- | --- |
| Tap, click or press Space | Drop a present. Aim for the chimney when its arrow turns green. |
| Drop it dead center | PERFECT! Fills the goose meter twice as fast. |
| Fill the goose meter | **GOOSE MODE.** Tap like mad: every gift finds a chimney. |
| Click the goose or press H | HONK. |
| Click the moon or Santa | Opinions. |
| Hit a snowman or a cat | See for yourself. |
| Tap the sky in the finale | Fireworks |

Do nothing and the goose drives. It loops on its own, so it works as a holiday screen too.

## How it works

One file, [`index.html`](index.html). No build, no dependencies, no image or audio files in the game: the sprites, the pixel font and the chiptune carols (public-domain tunes) are all drawn and played by the code.

Inside [Pi Roam](https://pi.dev/roam), paste it into a widget and everyone who opens it shares one gift count.

`tools/record.sh` renders the [greeting video](videos/merry-christmas.mp4), the [gameplay video](videos/goose-mode.mp4) and the link preview. It needs Node, ffmpeg and [agent-browser](https://github.com/vercel-labs/agent-browser).

## Thank you, Pi

Made with Pi in [Pi Roam](https://pi.dev/roam), by Earendil. Thank you, Pi, for making this so much fun to make.

## License

[MIT](LICENSE). Remix it, share it, put your own goose in it.

Merry Christmas and happy holidays, everyone!
