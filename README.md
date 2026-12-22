# The Infinite Buddha

A new Buddha Daily.

**Live site:** https://www.theinfinitebuddha.xyz

Project by Jeffrey Fudenna, learning to use AI. Built with Claude Code.

Open source under the MIT License.

## How a Buddha is made

Every night `generate_buddha.py` picks a mood, fills a set of slots (material, kind of Buddha,
pose, place, time of day, medium, lighting, ...) with words from `data/vocabulary.json` that fit
it, writes them into a short descriptive paragraph and asks Gemini for the image.

| Mood | Feel | Share of nights |
|---|---|---|
| organic | old temple garden: stone, wood, clay, sand, salt | 19% |
| living | made of plants: moss, willow, petals, roots | 19% |
| morning | bright, white and airy | 12% |
| everyday | city and home: windowsill, noodle shop, bus stop | 12% |
| daydream | playful: paper, felt, clouds, sea-glass | 12% |
| cosmic | space and light | 25% |

Edit the JSON to add words or change these shares. Words that would clash (moonlight and
sunshine, snow and cherry blossoms) block each other through its `is` and `excludes` lists.
Preview the results without spending an API call:

```bash
python generate_buddha.py --dry-run 20
```

### Popular traits come back more often

Each Buddha's opens in its first week are saved to `data/views.json`. The materials, places,
poses and mediums of the most-opened ones become up to 3x as likely to be picked. A quarter of
picks ignore popularity, no word returns within 3 pieces, and nothing changes until there are
30 opens in total. The settings are at the top of `generate_buddha.py`.

The nightly job reads the counts from Vercel Web Analytics with a `VERCEL_ANALYTICS_TOKEN`
secret (scoped to this one project). Without it, no new counts are added.

### Changing the image model

The image model defaults to `gemini-3.1-flash-image`. If Google renames or retires it,
set the `BUDDHA_MODEL` environment variable to another image model instead of editing
the script (for the nightly job, add it to the `env:` of the "Generate new art piece"
step in `.github/workflows/generate_art.yml`):

```bash
BUDDHA_MODEL=some-other-image-model python generate_buddha.py
```

## License

MIT License. See [LICENSE](LICENSE). Free to use, change and share.
