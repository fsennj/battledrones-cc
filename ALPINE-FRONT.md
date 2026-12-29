# Alpine Front

In **Skirmish**, choose **Wörgl Sidings** or **Inn Bend** under Alpine Front. Tap **View map** to inspect the field, tap again on the terrain to zoom and drag to pan. Play directly from the preview or close it to adjust the match. The existing map selection and difficulty carry over between sessions. A fresh installation still opens on Crosswind Basin.

| Field | Opening | Alternate route |
| --- | --- | --- |
| Wörgl Sidings | Use the through road to capture the yard. Keep a mobile squad near the switches. | Follow an outer road to the crystal spur when the middle is defended. |
| Inn Bend | Scout the closest ford, secure its relay and keep armour at the bridge. | Use the opposite ford to reach the rear of a bridge defence. |

Both fields are 88×88 with two starting bases, three Uplinks in objective play, six scrap fields and two crystal deposits. A tracked vehicle can cross Inn Bend at either ford or via the central bridge. Rails and arches are scenery. Uncharted random maps keep their terrain hidden.

## Art and compatibility

The HQ has a glazed command dome, an armoured collar and lit observation towers. The fabrication plant has a loading crane. The harvester carries a reinforced tipping body, the Stinger has a rangefinder, and the Mastodon has armoured turret racks. Existing turret pivots, resource rules and combat statistics still apply.

The skirmish preview uses the baked aerial when available. It can paint the terrain locally if the aerial is missing. Supply drops, Uplinks, bases and resource overlays use map coordinates. Each new battlefield adds one merged landmark mesh.

The phone lobby keeps map code 15 for the six expanded two-player classics, Crosswind Basin and Iron Junction. Code 14 carries the next eight slots using the same three-bit index. Use this build on both phones for the Alpine maps.

## Reproducing the checks

From the game directory with dependencies installed, run the focused checks and the production build.

```sh
node_modules/.bin/vitest run tests/alpine.test.ts tests/field-defences.test.ts tests/expanded-maps.test.ts tests/hd-graphics.test.ts tests/terrain-art.test.ts tests/versus-pairing.test.ts --maxWorkers=2
node_modules/.bin/tsc --noEmit
VITE_BATTLEDRONES_RELAY_URL=wss://battledrones.senn-tech.com/relay node_modules/.bin/vite build
```

Open `?map=woergl-sidings-expanded&graphics=hd` or `?map=inn-bend-expanded&graphics=hd` on a local game build. Choose **Blitz** and compare **Base** and **Detail**. Inspect the map centre to see the tracks or bridge. Test a new random field in Uncharted mode to check that no preview is visible.

Four headless matches used world seed 181 and AI seed 991. Balanced beat Rush from both sides on both fields in 10.0–11.8 minutes of game time. This small sample checks that the games can finish. It does not establish competitive balance.
