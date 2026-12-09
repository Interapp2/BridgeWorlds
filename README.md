# Bridge Worlds

The atlas of Pangia. Static site: `index.html`, the task games' rules and opponents in `games.js`, the main theme `varrowen-theme.mp3`, and the photo-real art in `art/`. Pushes to `main` deploy to the Hostinger site.

## art/

| Path | What it is |
| --- | --- |
| `map-4k.jpg`, `map-2k.jpg` | Satellite-style photograph of Pangia, draped over the 3D relief. Pixel-aligned to world x/1600, z/1000 (2k is the phone fallback). |
| `ref/map-reference.jpg` | The top-down render of the relief the photograph was painted from. Re-use it to regenerate the map. |
| `open/1.mp4`, `open/2.mp4` (+ `.jpg` posters) | Opening film behind the title lines. |
| `city/<slug>.jpg` | One photograph for each of the 18 cities, shown when you fly to or click a city. |
| `city/<seat>.mp4` | Living 5-second loops for the six seats (Valdaure, Caelwyth, Tazhakhar, Phaelion, Itzarra, Isvold). |
| `rite/<K><sex>.jpg` | The coming-of-age rite of each realm, in a young man (0) and young woman (1) version. |
| `por/<K><tier><sex>-<stage>.jpg` | Character portraits: realm C V O H S N, standing 0 poor to 3 noble, sex 0/1, stage y (13-19), g (20-54), e (55+). The adult and elder faces are aged from the youth face. |
| `cul/<K>-street.jpg`, `cul/<K>-custom.jpg` | Two culture scenes per realm (daily life and a signature custom), shown on that realm's culture page. |
| `flag/<K>.jpg`, `ruler/<K>.jpg` | Each realm's banner and its sovereign. |
| `board.jpg` | Oak plank texture behind the notice board. |

## Realms, tongues and names

Each realm speaks its own tongue, and its cities, provinces and people are named in it. The full culture guide (dress, building, customs, food, faith, rites of death) lives in the `CULT` table in `index.html` and is shown in game on each realm's culture page.

| Realm | Tongue | Seat | Cities | People are named |
| --- | --- | --- | --- | --- |
| Calderis | Caldrese (soft legal Romance: -enne, -orre, -ance) | Valdaure | Lisandre, Salmera | given name, of House … |
| Vael Thorne | Vaelish (sung forest tongue: ae, th, w, -wen, -dyr) | Caelwyth | Saerloth, Wenndyr | given name ys grove |
| Ostrin Steppe | Ostric (hard steppe tongue: kh, q, z, -tai, -qan) | Tazhakhar | Ulkesh, Burzai | given name, of the … clan |
| Hallowmere | Lanternic (liturgical: ph, th, y, -ion, -essa) | Phaelion | Thessamar, Ylessa | given name, of the … chapel |
| Shale Reach | Shale cant (harbour tongue: tx, tz, rr, -eta, -aga) | Itzarra | Gorrondo, Katea | given name and ship |
| Nordvast | Norrish (northern: hr, sk, -vik, -heim, -vald) | Isvold | Kolheim, Brannvik | given name and mother's name (-son, -sdóttir) |

## Task games, ranks and chronicles

Every notice-board answer that takes effort is played out as a game of skill (`games.js` holds the rules and the opponents, `index.html` draws them):

| Skill | Game | Rules | Used for |
| --- | --- | --- | --- |
| Arms | Five in a Row | 15 x 15, rival opens in the centre and reads runs of fours | musters, sieges |
| Trade | The Haggle | find a four-figure price (I to VI) in six offers, gold and silver marks | selling, paying, bread for the camp, caravan runs |
| Law | The Ledger | eight pairs of faces, at most six mistakes | courts, witnesses, letters |
| Craft | Set the Stones | 3 x 3 sliding picture of the work, a move limit of best + 12 | labour on great works |
| Scouting | Tracking | 8 x 8 squares, distance clues, the quarry moves after every second miss, six searches | searches, spies, the long hunt |
| Valour | The Lists | strike the gold three times, beat the rival's score | tourneys, renown deeds |

Winning gives the answer's full reward and one renown more; losing halves the gains and keeps the costs. Each realm keeps a book of ranks in its own titles (`RANKS` in `index.html`); station sets the start and every task and win adds deeds. The Chronicles tab has three books: your life (with skills and wins), the book of your realm, and Pangia.
