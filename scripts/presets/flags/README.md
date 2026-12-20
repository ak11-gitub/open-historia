# Historical flags

The flags the historical scenarios fly: each country's flag as it was in the
scenario's year, 256 pixels wide, the size the game uses for every flag. A
preset names the ones it uses in its spec (`flags`), and `build-preset.mjs`
puts them in the scenario's `flags.json`.

Each one is drawn from a file on Wikimedia Commons, named in `SOURCES.json`
(`https://commons.wikimedia.org/wiki/File:<title>`). The file's page there gives
its author and licence: most are in the public domain, and the rest are under
free licences that ask for that credit, which the page and this list give.

To add one, put its key and Commons title in `SOURCES.json` and run
`node scripts/presets/fetch-historical-flags.mjs`.
