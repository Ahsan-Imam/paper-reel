# The drawing kit: names and options

Everything here is in `production/papercut/paper.js` and can be used directly in `<name>.js`. The canvas is 1080 x 1920, y grows downwards.

## Colours, shapes, helpers

- `C.` ink deep teal sky red rust gold cream tan wood plum navy green grey
- `piece(path, colour, { sh, edge, pat })`: a filled paper shape with shadow and light edge. `sh: 0` no shadow, `edge: 0` no edge, `pat() {}` draws a pattern inside the shape. A path is an SVG path string, `rr(x, y, w, h, radius)` or `el(x, y, rx, ry, turn)`.
- `line([[x, y], ...], width, colour, { sh, cap })`: a stroke. No edge, and a shadow only with `sh: 1`.
- `text(words, x, y, size, colour, { a: "left", stroke, sh, w })`, centred on x and y. `tw(words, size)` is its width.
- `at(x, y, size, turn, () => { ... })`: draw something moved, scaled (a number, or `[x, y]` to stretch) and turned.
- Time: `seg(t, a, b)` runs 0 to 1 between two seconds. Shape it with `eio`, `out`, `back`, `bounce`. `pop(t, start, length)` grows from 0 to 1 with a small overshoot, `shake(t, at, length, strength)` is called before drawing, `blink(t, offset)` and `talkAt(t)` (open while a word is spoken) go into a pose. `lerp(from, to, k)`, `clamp(k)`, `rnd(i)` (the same random number for the same i), `sin`, `cos`, `min`, `max`, `floor`, `abs`, `TAU`.

- `c` is the canvas context for anything else, `W` and `H` its size, `lines` the spoken lines with word times. `T(id, word)` and, in `REEL.shots` and `sounds`, `a(id, word, shift)`: shift is -0.08 seconds unless given.

## Sets

`fill(colour)`, `rays(colour1, colour2, x, y, turn, count)`, `store(scroll, wall, darkStripe)`, `floorTiles(y, colour1, colour2, scroll)`, `curtain(open)`, `lamp(x, y)`, `shelfUnit(x, y, width, seed)`. A street, an office and a stage are drawn inside `shopping-cart.js`: copy from there.

## Props

`item(kind, colourNumber)` with kind can, jar, milk, box, bread, apple, melon, carrot (stands on 0, 0: place it with `at`). `basket(w, h, { n, handle, col })`. `cart`, `modernCart`, `chair`, `buggy` (all `x, y, size`, y is the ground). `wheel(x, y, radius, turn)`, `coin(x, y, size, spin)`, `hand(x, y, size, turn, skin, cuff)`, `speech(x, y, w, h, [tipX, pointX], k)`.
`pusher(look, x, y, size, pose)` is a person with a cart: `modern: 1` for today's, `n` and `n2` for how full.

## People

Ready: goldman (brown suit, no hat), rose (red cloche), pearl (yellow check dress), ida (orange dress, bun), walt (moustache, waistcoat), otis (blue suit, fedora), hank (green jacket, cap), maya (today: hoodie, headphones). All but maya are dressed for the 1930s: other times need new looks.

Add one from `<name>.js`, without touching `paper.js`:

```js
LOOKS.gent = { skin: "#eec09a", hair: "short", hc: "#4a3222", coat: "#5a2a4c", leg: "#3a2a22", tie: C.cream, hat() { piece("M -120 -880 L 0 -990 L 125 -880 Q 0 -910 -120 -880 Z", C.ink); } };
```

| Field | Values |
|---|---|
| `skin`, `hc` | skin and hair colour (required) |
| `hair` | goldman (high forehead), short, bob, bun, pony |
| `coat` + `leg` | jacket and trousers. Add `tie`, `stripe: 1`, `hood: 1`, or `vest` (colour; `coat` is then the shirt) |
| `dress` | instead of coat and leg. Add `dots: 1` or `checks: 1` |
| `hat` + `hatc` | cloche, pill, flat, fedora, or a function that draws one on the head (it moves with the head: brim at about y -900, 160 to each side) |
| `lip`, `stache`, `phones` | 1 |

`mood: "proud"` closes the eyes, so `eye` and `blink` do nothing with it. Give a real person their own look and name: the ready `otis` is not Elisha Otis.

**Measures**, in the person's own units, from the point between the feet, up is negative: hips -370, shoulders (-36, -590) near and (42, -596) far, chin -670, eyes -820, top of the head -950. `h1` and `h2` use the same units. With `bust: 1` the body ends at -330 and y still counts from the missing feet, so hide the cut behind a table, a counter or the frame.

**Holding something:** the hand is at `x + dir * size * h1[0]`, `y + size * h1[1]`. Draw the prop there first, then the person, and the fingers cover it.
