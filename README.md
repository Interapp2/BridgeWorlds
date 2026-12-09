# Bridge Worlds

The atlas of Varrowen. Static site: `index.html`, the main theme `varrowen-theme.mp3`, and the photo-real art in `art/`. Pushes to `main` deploy to the Hostinger site.

## art/

| Path | What it is |
| --- | --- |
| `map-4k.jpg`, `map-2k.jpg` | Satellite-style photograph of Varrowen, draped over the 3D relief. Pixel-aligned to world x/1600, z/1000 (2k is the phone fallback). |
| `ref/map-reference.jpg` | The top-down render of the relief the photograph was painted from. Re-use it to regenerate the map. |
| `open/1.mp4`, `open/2.mp4` (+ `.jpg` posters) | Opening film behind the title lines. |
| `city/<slug>.jpg` | One photograph for each of the 18 cities, shown when you fly to or click a city. |
| `city/<seat>.mp4` | Living 5-second loops for the six seats (Valdaure, Caelwyth, Tazhakar, Phaelion, Itzarra, Isvald). |
| `rite/<K><sex>.jpg` | The coming-of-age rite of each realm, in a young man (0) and young woman (1) version. |
| `por/<K><tier><sex>-<stage>.jpg` | Character portraits: realm C V O H S N, standing 0 poor to 3 noble, sex 0/1, stage y (13-19), g (20-54), e (55+). The adult and elder faces are aged from the youth face. |
| `cul/<K>-street.jpg`, `cul/<K>-custom.jpg` | Two culture scenes per realm (daily life and a signature custom), shown on that realm's culture page. |
| `flag/<K>.jpg`, `ruler/<K>.jpg` | Each realm's banner and its sovereign. |
| `board.jpg` | Oak plank texture behind the notice board. |

## Realms, tongues and names

Each realm speaks its own tongue, and its cities, provinces and people are named in it. The full culture guide (dress, building, customs, food, faith, rites of death) lives in the `CULT` table in `index.html` and is shown in game on each realm's culture page.

| Realm | Tongue | Seat | Cities | People are named |
| --- | --- | --- | --- | --- |
| Caldris | Caldrese (soft legal Romance: -enne, -orre, -ance) | Valdaure | Lisandre, Salmerre | given name, of House … |
| Vael Thorn | Vaelish (sung forest tongue: ae, th, w, -wen, -dyr) | Caelwyth | Saerloth, Wenndyr | given name ys grove |
| Ostrin Marches | Ostric (hard steppe tongue: kh, q, z, -tai, -qan) | Tazhakar | Ulqesh, Burzai | given name, of the … clan |
| Hollowmere | Lanternic (liturgical: ph, th, y, -ion, -essa) | Phaelion | Thessamar, Ylessa | given name, of the … chapel |
| Shale Coast | Shale cant (harbour tongue: tx, tz, rr, -eta, -aga) | Itzarra | Gorrondo, Ardoki | given name and ship |
| Norvast | Norrish (northern: hr, sk, -vik, -heim, -vald) | Isvald | Kolbrekka, Brannvik | given name and mother's name (-son, -sdóttir) |
