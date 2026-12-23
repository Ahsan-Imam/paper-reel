// Paper cut-out drawing kit: every shape is a "piece" with a soft shadow and a light cut edge. Canvas is 1080x1920.
const W = 1080, H = 1920;
const cv = document.getElementById("c"), main = cv.getContext("2d");
let c = main;
const C = { ink: "#14231f", deep: "#12403b", teal: "#1f7a70", sky: "#8cc4b8", red: "#d6452c", rust: "#a8351f", gold: "#eab13c", cream: "#f6ecd2", tan: "#c99a5e", wood: "#8a5532", plum: "#5a2a4c", navy: "#27425f", green: "#6f9a4e", grey: "#8b8f8a" };
const TAU = Math.PI * 2, { sin, cos, abs, min, max, floor, hypot, atan2 } = Math;
const clamp = (x, a = 0, b = 1) => min(b, max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = (k) => k * k * (3 - 2 * k), out = (k) => 1 - (1 - k) ** 3;
const back = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2);
const pop = (t, a, d = 0.28) => back(seg(t, a, a + d));
const bounce = (k) => (k < 0.55 ? (k / 0.55) ** 2 : 1 - 0.16 * sin(((k - 0.55) / 0.45) * Math.PI));
const rnd = (i) => { const x = sin(i * 127.1 + 11.7) * 43758.5453; return x - floor(x); };

function at(x, y, s, r, fn) { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); }
function shadow(k = 1) { const m = c.getTransform(), z = hypot(m.a, m.b); c.shadowColor = "rgba(8,14,12,.42)"; c.shadowBlur = 13 * z * k; c.shadowOffsetX = 7 * z * k; c.shadowOffsetY = 9 * z * k; }
const noShadow = () => { c.shadowColor = "transparent"; c.shadowBlur = c.shadowOffsetX = c.shadowOffsetY = 0; };
// path: a Path2D or an SVG path string
const P = (p) => (typeof p === "string" ? new Path2D(p) : p);
function piece(path, fill, o = {}) {
	const p = P(path);
	c.save(); if (o.sh !== 0) shadow(o.sh ?? 1); c.fillStyle = fill; c.fill(p); noShadow();
	if (o.pat) { c.save(); c.clip(p); o.pat(); c.restore(); }
	c.strokeStyle = "rgba(255,255,255,.2)"; c.lineWidth = o.edge ?? 2.5; if (c.lineWidth && o.edge !== 0) c.stroke(p);
	c.restore();
}
function line(pts, w, col, o = {}) {
	c.save(); c.lineCap = o.cap || "round"; c.lineJoin = "round"; if (o.sh) shadow(o.sh);
	c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
	c.strokeStyle = col; c.lineWidth = w; c.stroke(); c.restore();
}
const rr = (x, y, w, h, r = 0) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const el = (x, y, a, b = a, r = 0) => { const p = new Path2D(); p.ellipse(x, y, a, b, r, 0, TAU); return p; };
const FONT = "Superclarendon";
function text(s, x, y, size, col, o = {}) {
	c.save(); c.font = `${o.w || 900} ${size}px ${FONT}`; c.textAlign = o.a || "center"; c.textBaseline = "middle"; c.lineJoin = "round";
	if (o.stroke) { shadow(0.8); c.strokeStyle = o.stroke; c.lineWidth = o.lw || size * 0.24; c.strokeText(s, x, y); noShadow(); } else if (o.sh) shadow(o.sh);
	c.fillStyle = col; c.fillText(s, x, y); c.restore();
}
const tw = (s, size, w = 900) => { c.save(); c.font = `${w} ${size}px ${FONT}`; const r = c.measureText(s).width; c.restore(); return r; };

// ---------- backgrounds ----------
const cache = {};
function still(key, fn) { // draw once, reuse as a picture
	if (!cache[key]) { const o = document.createElement("canvas"); o.width = W + 400; o.height = H + 400; const keep = c; c = o.getContext("2d"); c.translate(200, 200); fn(); c = keep; cache[key] = o; }
	c.drawImage(cache[key], -200, -200);
}
const fill = (col) => { c.fillStyle = col; c.fillRect(-900, -900, W + 1800, H + 1800); };
function rays(a, b, x, y, rot, n = 14) {
	fill(a); c.fillStyle = b;
	for (let i = 0; i < n; i++) { const q = rot + (i / n) * TAU; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 2600 * cos(q), y + 2600 * sin(q)); c.lineTo(x + 2600 * cos(q + Math.PI / n), y + 2600 * sin(q + Math.PI / n)); c.fill(); }
}
function floorTiles(y0, a, b, shift = 0) { // checkered floor going back to y0
	c.save(); c.beginPath(); c.rect(-900, y0, W + 1800, 2000); c.clip(); c.fillStyle = a; c.fillRect(-900, y0, W + 1800, 2000); c.fillStyle = b;
	const ys = [0, 40, 95, 170, 275, 420, 620, 900, 1300];
	for (let r = 0; r < ys.length - 1; r++) for (let i = -16; i < 16; i++) if ((i + r) & 1) {
		const X = (q, y) => 540 + (((q * 170 + (shift % 340)) * (y + 330)) / 420), y1 = ys[r], y2 = ys[r + 1];
		c.beginPath(); c.moveTo(X(i, y1), y0 + y1); c.lineTo(X(i + 1, y1), y0 + y1); c.lineTo(X(i + 1, y2), y0 + y2); c.lineTo(X(i, y2), y0 + y2); c.fill();
	}
	const g = c.createLinearGradient(0, y0, 0, y0 + 160); g.addColorStop(0, "rgba(0,0,0,.45)"); g.addColorStop(1, "transparent"); c.fillStyle = g; c.fillRect(-900, y0, W + 1800, 160); c.restore();
}
function shelfUnit(x, y, w, seed, o = {}) { // three full shelves
	piece(rr(x, y, w, 640, 8), o.back || "#5b3a26"); 
	for (let r = 0; r < 3; r++) {
		const by = y + 195 + r * 210; let px = x + 26, i = 0;
		while (px < x + w - 70) { const k = ["can", "milk", "box", "jar", "can", "bread"][floor(rnd(seed + r * 9 + floor(i / 3)) * 6)]; const d = k === "bread" ? 112 : k === "box" ? 74 : 62; if (px + d > x + w - 14) break; at(px + d / 2, by, 0.95, 0, () => item(k, floor(rnd(seed + r * 9 + floor(i / 3)) * 90))); px += d; i++; }
		piece(rr(x - 8, by, w + 16, 20, 4), C.tan);
	}
}
function lamp(x, y) { line([[x, -300], [x, y]], 6, C.ink); piece(`M ${x - 75} ${y + 60} Q ${x - 60} ${y - 10} ${x} ${y - 14} Q ${x + 60} ${y - 10} ${x + 75} ${y + 60} Z`, C.red); piece(el(x, y + 62, 34, 12), "#ffe9a8", { sh: 0 });
	const g = c.createLinearGradient(0, y + 60, 0, y + 1100); g.addColorStop(0, "rgba(255,232,165,.32)"); g.addColorStop(1, "transparent"); c.fillStyle = g; c.beginPath(); c.moveTo(x - 60, y + 62); c.lineTo(x + 60, y + 62); c.lineTo(x + 330, y + 1100); c.lineTo(x - 330, y + 1100); c.fill(); }
function store(shift = 0, wall = C.teal, dark = "#1a6a61") { // scrolling shop interior
	fill(wall); const u = 660, off = ((shift % (u * 2)) + u * 2) % (u * 2);
	c.fillStyle = dark; for (let x = -600; x < W + 600; x += 90) c.fillRect(x, -900, 42, 2400);
	for (let i = -2; i < 4; i++) { const k = ((i % 2) + 2) % 2, key = "shelf" + k;
		if (!cache[key]) { const o = document.createElement("canvas"); o.width = 660; o.height = 720; const keep = c; c = o.getContext("2d"); shelfUnit(40, 30, 570, k * 31 + 5); c = keep; cache[key] = o; }
		c.drawImage(cache[key], i * u - off + 60, 560); }
	c.fillStyle = "rgba(10,40,36,.28)"; c.fillRect(-900, -900, W + 1800, H + 1800);
	floorTiles(1230, "#efe2c0", "#255c55", -shift * 0.8);
}
function curtain(k = 1, col = C.red, dk = C.rust) {
	for (const d of [-1, 1]) c.save(), c.translate(540, 0), c.scale(d, 1), (() => { for (let i = 0; i < 7; i++) { const x = 540 - i * 90 * k + 40; piece(`M ${x} -300 L ${x} 1700 Q ${x - 55} 1730 ${x - 100 * k - 8} 1700 L ${x - 100 * k - 8} -300 Z`, i % 2 ? dk : col, { sh: 0.8 }); } })(), c.restore();
}

// ---------- props ----------
function item(k, v = 0) { // stands on y=0
	const col = [C.red, C.teal, C.gold, C.navy, C.green][v % 5];
	if (k === "can") { piece(rr(-27, -78, 54, 78, 7), "#d8d5c8"); piece(rr(-27, -62, 54, 46, 0), col, { sh: 0, edge: 0 }); c.fillStyle = C.cream; c.fill(el(0, -39, 14)); }
	if (k === "jar") { piece(rr(-26, -74, 52, 74, 12), "#e7c27a"); piece(rr(-22, -90, 44, 18, 4), col, { sh: 0.4 }); c.fillStyle = C.cream; c.fillRect(-26, -50, 52, 26); }
	if (k === "milk") { piece("M -23 0 L -23 -74 Q -23 -90 -11 -100 L -11 -126 L 11 -126 L 11 -100 Q 23 -90 23 -74 L 23 0 Z", "#fbf8ec"); piece(rr(-14, -136, 28, 16, 4), v % 2 ? C.navy : C.red, { sh: 0.4 }); }
	if (k === "box") { piece(rr(-33, -112, 66, 112, 3), col); c.fillStyle = C.cream; c.fill(el(0, -66, 20)); c.fillRect(-20, -32, 40, 9); }
	if (k === "bread") { piece("M -55 0 L -55 -36 Q -60 -72 -20 -72 L 24 -72 Q 60 -70 54 -34 L 54 0 Z", "#c98742"); for (const x of [-28, 0, 28]) line([[x - 6, -30], [x + 8, -58]], 7, "#f0c98a"); }
	if (k === "apple") { piece(el(0, -30, 32, 30), C.red); line([[0, -56], [8, -74]], 6, C.wood); c.fillStyle = "rgba(255,255,255,.4)"; c.fill(el(-12, -40, 7, 10, 0.5)); }
	if (k === "melon") { piece(el(0, -52, 62, 52), C.green, { pat() { for (const x of [-40, -14, 14, 40]) line([[x * 0.6, -110], [x * 1.3, -52], [x * 0.6, 10]], 9, "#48703a"); } }); }
	if (k === "carrot") { piece("M -14 -96 Q 0 -108 14 -96 L 3 0 L -3 0 Z", "#e07a2c"); for (const d of [-14, 0, 14]) line([[0, -98], [d, -140]], 8, C.green); }
}
const FULL = [["milk", -62, 0], ["box", 0, 2], ["bread", 40, 4], ["carrot", -28, 1], ["can", 66, 1], ["apple", 8, 0], ["can", -40, 3]];
function basket(w, h, o = {}) { // wire basket; top centre is (0,0)
	const b = w * 0.4, a = w / 2;
	const n = o.n ?? 0; for (let i = 0; i < min(n, FULL.length); i++) { const [k, x, v] = FULL[i]; at((x * w) / 230, h * 0.45 - (i > 4 ? 40 : 0), w / 250, (rnd(i + 3) - 0.5) * 0.3, () => item(k, v)); }
	c.save(); shadow(0.7); c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = o.col || "#efe6cb"; c.lineWidth = w * 0.022; c.beginPath();
	for (let i = 0; i <= 8; i++) { c.moveTo(-a + (i / 8) * 2 * a, 0); c.lineTo(-b + (i / 8) * 2 * b, h); }
	for (const k of [0.36, 0.7]) { c.moveTo(-lerp(a, b, k), h * k); c.lineTo(lerp(a, b, k), h * k); } c.stroke();
	c.lineWidth = w * 0.045; c.beginPath(); c.moveTo(-a - 5, 0); c.lineTo(a + 5, 0); c.moveTo(-b, h); c.lineTo(b, h); c.stroke(); c.restore();
	if (o.handle) { c.save(); shadow(0.6); c.strokeStyle = C.wood; c.lineWidth = w * 0.06; c.lineCap = "round"; c.beginPath(); c.ellipse(0, 0, a * 0.8, o.handle, 0, Math.PI, TAU); c.stroke(); c.restore(); }
}
function wheel(x, y, r, rot) { piece(el(x, y, r), C.ink, { sh: 0.7 }); at(x, y, 1, rot, () => { for (let i = 0; i < 3; i++) line([[-r * 0.55 * cos(i * 1.05), -r * 0.55 * sin(i * 1.05)], [r * 0.55 * cos(i * 1.05), r * 0.55 * sin(i * 1.05)]], r * 0.16, "#d9d2b8"); }); c.fillStyle = C.red; c.fill(el(x, y, r * 0.22)); }
// Goldman's 1937 folding cart after US patent 2,196,914: one long bar from the handle to the front castor, crossed by a short one. Pusher on the left, ground at y=0.
function cart(x, y, s, o = {}) {
	at(x, y, s, o.r || 0, () => {
		const f = "#c23a24";
		line([[95, -375], [-135, -34]], 17, "#93291a", { sh: 1 }); line([[-215, -500], [150, -34]], 19, f, { sh: 1 });
		piece(el(5, -218, 13), C.gold, { sh: 0.4 });
		at(15, -196, 1, 0, () => basket(265, 112, { n: o.n2 ?? 0 })); line([[-110, -76], [130, -76]], 12, f);
		at(15, -474, 1, 0, () => basket(290, 122, { n: o.n ?? 0 })); line([[-115, -346], [140, -346]], 12, f);
		line([[-252, -500], [-196, -500]], 27, C.wood, { sh: 0.7 });
		wheel(-135, -32, 32, o.roll || 0); wheel(150, -24, 24, (o.roll || 0) * 1.3);
	});
}
function modernCart(x, y, s, o = {}) {
	at(x, y, s, 0, () => {
		const g = "#b9c3c4"; line([[-150, -200], [-120, -60], [170, -60]], 18, "#8c999b", { sh: 1 });
		for (const [k, px, v] of [["box", -60, 1], ["milk", 10, 1], ["bread", 80, 0], ["carrot", 130, 0], ["box", 150, 2]]) at(px, -300, 1.15, (px % 7) * 0.02, () => item(k, v));
		c.save(); shadow(); c.strokeStyle = g; c.lineWidth = 7; c.beginPath(); for (let i = 0; i <= 11; i++) { c.moveTo(-190 + i * 39, -440 + i * 4); c.lineTo(-150 + i * 29, -200 + i * 1); } for (const k of [0.33, 0.66]) { c.moveTo(-190 + 40 * k, -440 + 240 * k); c.lineTo(239 - 70 * k, -396 + 207 * k); } c.stroke(); c.lineWidth = 15; c.lineJoin = "round"; c.beginPath(); c.moveTo(-190, -440); c.lineTo(239, -396); c.lineTo(169, -189); c.lineTo(-150, -200); c.closePath(); c.stroke(); c.restore();
		line([[-190, -440], [-250, -505]], 14, g, { sh: 0.6 }); line([[-275, -508], [-215, -508]], 30, C.red, { sh: 0.6 }); wheel(-115, -28, 28, o.roll || 0); wheel(160, -28, 28, o.roll || 0);
	});
}
function chair(x, y, s, o = {}) { // wooden folding chair, side on, same crossed legs as the cart
	at(x, y, s, 0, () => {
		line([[95, -300], [-135, -12]], 24, "#6d4024", { sh: 1 }); line([[-215, -640], [150, -12]], 26, C.wood, { sh: 1 });
		for (const k of [0, 1]) piece(`M ${-238 + k * 50} ${-620 + k * 86} l 34 -20 l 34 56 l -34 20 Z`, C.tan);
		piece(rr(-120, -326, 262, 32, 10), C.tan); piece(el(8, -246, 11), C.gold, { sh: 0.3 });
	});
}
function buggy(x, y, s, r = 0, roll = 0) {
	at(x, y, s, r, () => { line([[-90, -60], [90, -190]], 12, C.ink); line([[90, -60], [-90, -190]], 12, C.ink); line([[-150, -240], [-240, -360], [-275, -355]], 15, C.ink, { sh: 0.7 });
		piece("M -165 -270 L 165 -270 Q 160 -140 30 -135 L -40 -135 Q -155 -140 -165 -270 Z", "#e08f86"); piece("M 0 -270 L 165 -270 Q 170 -430 0 -440 Z", "#c96a62"); for (const q of [0.35, 0.75, 1.15]) line([[0, -270], [165 * cos(q), -270 - 168 * sin(q)]], 5, "#a24d47"); piece(rr(-172, -284, 344, 24, 12), C.cream);
		for (const px of [-95, 95]) { c.save(); shadow(0.6); c.strokeStyle = C.ink; c.lineWidth = 13; c.stroke(el(px, -58, 54)); c.restore(); for (let i = 0; i < 4; i++) line([[px - 50 * cos(roll + i * 0.785), -58 - 50 * sin(roll + i * 0.785)], [px + 50 * cos(roll + i * 0.785), -58 + 50 * sin(roll + i * 0.785)]], 5, C.ink); } });
}
function coin(x, y, s, spin = 0) { at(x, y, [s * max(0.16, abs(cos(spin))), s], 0, () => { piece(el(0, 0, 46), "#c98d22"); piece(el(0, 0, 37), C.gold, { sh: 0, edge: 3 }); text("$", 0, 3, 46, "#9c6713"); }); }
function hand(x, y, s, r, skin, cuff) { at(x, y, s, r, () => { if (cuff) piece(rr(-62, -34, 40, 68, 8), cuff, { sh: 0.6 }); piece("M -30 -28 Q 0 -44 34 -34 Q 50 -28 48 0 Q 50 30 30 34 Q 0 42 -30 26 Z", skin, { sh: 0.7 }); line([[-4, -22], [18, -46]], 19, skin); for (const q of [-12, 3, 18]) line([[22, q], [44, q]], 3, "rgba(60,25,10,.35)"); }); }
function speech(x, y, w, h, tip, k) { if (k <= 0) return; at(x, y, k, 0, () => { piece(`M ${tip[0] - 34} ${h / 2 - 8} L ${tip[0] + 34} ${h / 2 - 8} L ${tip[1]} ${h / 2 + 74} Z`, C.cream); piece(rr(-w / 2, -h / 2, w, h, 34), C.cream); c.fillStyle = C.cream; c.fillRect(tip[0] - 31, h / 2 - 14, 62, 11); }); }

// ---------- people ----------
const LOOKS = {
	goldman: { skin: "#eec09a", hair: "goldman", hc: "#6b4a30", coat: "#8b4a2f", leg: "#4a2c22", tie: C.gold, stripe: 1 },
	rose: { skin: "#f0c6a2", hair: "bob", hc: "#7a3420", hat: "cloche", hatc: C.red, dress: "#2f6f7d", dots: 1, lip: 1 },
	pearl: { skin: "#8a5636", hair: "bun", hc: "#231613", dress: C.gold, checks: 1, lip: 1, hat: "pill", hatc: C.plum },
	ida: { skin: "#dca67c", hair: "bun", hc: "#3b2a22", dress: "#b7532f", dots: 1, lip: 1 },
	walt: { skin: "#e2aa7e", hair: "short", hc: "#2f211a", hat: "flat", hatc: "#7d7a5c", vest: C.gold, coat: "#f2e6cc", leg: "#3a4a55", stache: 1 },
	otis: { skin: "#74452b", hair: "short", hc: "#1c1210", hat: "fedora", hatc: "#3a5a6b", coat: "#3a5a6b", leg: "#263a45", tie: C.red, stripe: 1 },
	hank: { skin: "#f0c09a", hair: "short", hc: "#b8752e", coat: "#64804a", leg: "#3c3a2a", tie: C.cream, hat: "flat", hatc: "#a3673a" },
	maya: { skin: "#a86d46", hair: "pony", hc: "#22161a", coat: "#7b4b94", leg: "#2c4569", hood: 1, lip: 0, phones: 1 },
};
function ik(a, b, l1, l2, bend) { const dx = b[0] - a[0], dy = b[1] - a[1], d = clamp(hypot(dx, dy), 1, l1 + l2 - 0.5), q = atan2(dy, dx), k = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [[a[0] + l1 * cos(q + bend * k), a[1] + l1 * sin(q + bend * k)], [a[0] + d * cos(q), a[1] + d * sin(q)]]; }
function arm(sh, to, L, sleeve, short, o) {
	const [e, h] = ik(sh, to, 135, 130, o.bend ?? 1), col = short ? L.skin : sleeve, q = atan2(h[1] - e[1], h[0] - e[0]);
	line([e, h], short ? 34 : 48, col, { sh: 0.9 }); line([sh, e], short ? 36 : 56, col, { sh: 0.6 }); if (short) line([sh, [lerp(sh[0], e[0], 0.45), lerp(sh[1], e[1], 0.45)]], 60, sleeve, { sh: 0.7 });
	hand(h[0] + 14 * cos(q), h[1] + 14 * sin(q), 0.82, q + (o.wrist || 0), L.skin, short ? null : L.vest ? null : C.cream);
}
// Feet at (x,y), about 1000 units tall. pose: walk (phase), lean, head, bob, h1/h2 = near/far hand targets; face: mood, eye [x,y], talk 0..1, blink
function person(who, x, y, s, p = {}) {
	const L = typeof who === "string" ? LOOKS[who] : who, w = p.walk, dir = p.dir || 1, dress = L.dress;
	at(x, y, [s * dir, s], 0, () => {
		const bob = w == null ? (p.bob || 0) : -abs(sin(w)) * 16;
		const foot = (ph) => (w == null ? [ph ? 48 : -42, 0] : [sin(w + ph) * 105, -max(0, cos(w + ph)) * 58]);
		const leg = (ph, col) => { const f = foot(ph), hip = [ph ? 24 : -18, -370 + bob], [k, a] = ik(hip, [f[0], f[1] - 30], 178, 178, -1); const wd = dress ? 34 : 62;
			line([k, a], wd - 6, col, { sh: 0.8 }); line([hip, k], wd, col, { sh: 0.5 }); at(a[0], a[1], 1, w == null ? 0 : max(0, -sin(w + ph)) * 0.5, () => piece(dress ? "M -22 -14 Q 0 -4 26 0 Q 62 8 62 30 L -10 30 L -14 30 L -24 30 Z" : "M -32 -14 L 20 -14 Q 72 -4 74 30 L -34 30 Z", dress ? L.hatc || C.red : "#2a1a14", { sh: 0.6 })); };
		if (!p.bust) { leg(Math.PI, dress ? L.skin : L.leg); leg(0, dress ? L.skin : L.leg); }
		c.save(); c.translate(0, -370 + bob); c.rotate(p.lean || 0); c.translate(0, 370);
		const sleeve = L.coat || dress, h1 = p.h1 || [40 + (w == null ? 0 : sin(w) * 60), -395], h2 = p.h2 || [70 - (w == null ? 0 : sin(w) * 60), -400];
		arm([42, -596], h2, L, sleeve, !!dress, { bend: p.b2, wrist: p.w2 });
		if (dress) { const sw = w == null ? 0 : sin(w * 2) * 10;
			const pat = () => { c.fillStyle = "rgba(255,244,214,.5)"; if (L.dots) for (let i = 0; i < 70; i++) c.fill(el(-190 + (i % 10) * 42 + (floor(i / 10) % 2) * 21, -640 + floor(i / 10) * 62, 7)); if (L.checks) { c.fillStyle = "rgba(160,70,20,.28)"; for (let i = 0; i < 12; i++) c.fillRect(-200 + i * 38, -660, 14, 520); for (let i = 0; i < 14; i++) c.fillRect(-200, -660 + i * 38, 420, 14); } };
			piece(`M -62 -430 L 66 -430 Q 100 -300 ${138 + sw} -172 Q 0 -146 ${-128 + sw} -172 Q -96 -300 -62 -430 Z`, dress, { pat }); piece("M -66 -625 Q 0 -660 66 -625 Q 80 -520 64 -420 L -62 -420 Q -84 -520 -66 -625 Z", dress, { pat }); piece(rr(-66, -440, 134, 28, 8), C.cream, { sh: 0.5 });
		} else { const pat = () => { if (L.stripe) for (let i = -5; i < 7; i++) line([[i * 24, -660], [i * 25, -300]], 2.5, "rgba(255,235,200,.22)"); };
			piece("M -78 -622 Q 0 -664 78 -622 Q 98 -480 86 -330 L -82 -330 Q -104 -480 -78 -622 Z", L.vest || L.coat, { pat });
			if (L.hood) { piece("M -86 -610 Q 0 -560 92 -616 Q 84 -668 0 -668 Q -90 -668 -86 -610 Z", "#6a3f80"); line([[20, -600], [18, -530]], 6, C.cream); line([[48, -602], [50, -540]], 6, C.cream); piece(rr(-40, -430, 110, 66, 18), "#6a3f80", { sh: 0.4 }); }
			else { piece("M -2 -648 L 66 -640 L 40 -500 Z", C.cream, { sh: 0.4 }); if (L.tie) piece("M 26 -634 L 48 -634 L 52 -610 L 58 -530 L 42 -505 L 30 -532 L 32 -610 Z", L.tie, { sh: 0.4 }); if (!L.vest) { piece("M -10 -652 L 36 -500 L 4 -430 L -34 -590 Z", L.coat, { sh: 0.5 }); piece("M 74 -640 L 40 -500 L 60 -450 L 88 -590 Z", L.coat, { sh: 0.5 }); } for (const by of [-440, -390]) c.fillStyle = C.ink, c.fill(el(46, by, 7)); }
		}
		piece(rr(-22, -690, 62, 70, 20), L.skin, { sh: 0.4 });
		c.save(); c.translate(8, -680); c.rotate(p.head || 0); c.translate(-8, 680); head(L, p); c.restore();
		arm([-36, -590], h1, L, sleeve, !!dress, { bend: p.b1, wrist: p.w1 });
		c.restore();
	});
}
function head(L, p) {
	const m = p.mood || "happy", ey = p.eye || [0.4, 0], talk = p.talk || 0, h = L.hair, dk = "rgba(70,25,10,.22)";
	if (h === "bob") piece("M -118 -740 Q -150 -930 10 -940 Q 80 -935 70 -850 L -30 -700 Q -110 -690 -118 -740 Z", L.hc);
	if (h === "bun") { piece(el(-108, -860, 50), L.hc); piece("M -104 -760 Q -130 -935 10 -938 L 40 -860 L -50 -730 Z", L.hc); }
	if (h === "pony") { piece(`M -80 -900 Q -190 -900 ${-190 + 12 * sin((p.walk || 0) * 2)} -660 Q -130 -700 -70 -800 Z`, L.hc); }
	piece("M -96 -850 C -104 -945 96 -950 102 -855 C 108 -815 106 -770 94 -732 C 82 -686 34 -668 2 -670 C -52 -674 -90 -712 -95 -770 Z", L.skin);
	c.fillStyle = "rgba(222,80,52,.26)"; c.fill(el(-14, -758, 26, 18)); c.fill(el(88, -762, 12, 16));
	// hair front
	if (h === "goldman") { piece("M -100 -745 Q -132 -880 -62 -925 Q 20 -968 70 -914 Q 20 -926 -20 -898 Q -52 -880 -58 -838 L -64 -780 L -74 -742 Z", L.hc); line([[-46, -905], [18, -934]], 4, "rgba(255,230,190,.35)"); }
	if (h === "short") piece("M -100 -745 Q -130 -950 10 -952 Q 100 -950 100 -868 Q 20 -900 -44 -868 L -58 -780 L -74 -745 Z", L.hc);
	if (h === "bob") piece("M -112 -720 Q -140 -950 20 -952 Q 100 -946 104 -864 Q 60 -900 0 -886 Q -48 -870 -50 -780 Q -56 -720 -84 -700 Q -106 -700 -112 -720 Z", L.hc);
	if (h === "bun") piece("M -100 -760 Q -124 -952 10 -954 Q 100 -950 102 -868 Q 40 -912 -30 -870 Q -56 -840 -64 -770 Z", L.hc);
	if (h === "pony") piece("M -100 -760 Q -124 -956 10 -958 Q 100 -954 104 -864 Q 60 -880 40 -912 Q -20 -870 -58 -850 L -66 -770 Z", L.hc);
	if (h !== "bob") { piece(el(-74, -778, 20, 27), L.skin, { sh: 0.3 }); line([[-80, -786], [-70, -776], [-76, -764]], 4, dk); }
	if (L.lip) piece(el(-72, -742, 9), C.cream, { sh: 0.3 });
	// eyes
	const shut = p.blink || m === "proud", wide = m === "shocked" ? 1.22 : m === "sly" || m === "bored" ? 0.72 : 1;
	for (const [ex, rx] of [[20, 25], [74, 20]]) {
		if (shut) { c.save(); c.strokeStyle = C.ink; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.arc(ex, -826, rx * 0.8, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); c.restore(); continue; }
		const e = el(ex, -820, rx, 29 * wide); piece(e, "#fffaf0", { sh: 0.25, edge: 0 });
		c.save(); c.clip(e); c.fillStyle = C.ink; const px = ex + ey[0] * rx * 0.5, py = -820 + ey[1] * 13; c.fill(el(px, py, 13, 15)); c.fillStyle = "#fff"; c.fill(el(px + 5, py - 6, 4.5));
		if (m === "sly" || m === "bored" || m === "angry") { c.fillStyle = L.skin; c.beginPath(); const y1 = m === "angry" ? -852 : -835, y2 = m === "angry" ? -828 : -835; c.moveTo(ex - 40, -880); c.lineTo(ex + 40, -880); c.lineTo(ex + 40, ex > 50 ? y1 : y2); c.lineTo(ex - 40, ex > 50 ? y2 : y1); c.fill(); } c.restore();
		if (L.lip) line([[ex - rx, -834], [ex - rx - 9, -842]], 5, C.ink);
	}
	// brows: [inner dy, outer dy]; the inner ends are between the eyes
	const [bi, bo] = { happy: [-6, 0], proud: [-10, 2], sad: [-16, 12], angry: [17, -10], sly: [12, -14], shocked: [-22, -20], bored: [4, 4], worried: [-18, 6] }[m] || [0, 0];
	line([[-4, -868 + bo], [18, -872 + (bi + bo) / 2 - 3], [38, -866 + bi]], 11, L.hc); line([[60, -866 + bi], [76, -872 + (bi + bo) / 2 - 3], [92, -866 + bo]], 11, L.hc);
	// nose
	piece("M 52 -812 Q 84 -790 84 -770 Q 78 -752 52 -760", L.skin, { sh: 0.45, edge: 0 }); line([[78, -760], [54, -758]], 4, dk);
	// mouth
	const lip = L.lip ? "#b8231f" : "#7c2a1c", open = max(talk, m === "shocked" ? 0.8 : 0);
	if (open > 0.12) { const hgt = 10 + open * 25, up = m === "happy" || m === "sly" || m === "proud"; const mp = up ? P(`M 14 -730 Q 48 -722 82 -732 Q 76 ${-722 + hgt} 46 ${-722 + hgt} Q 20 ${-722 + hgt} 14 -730 Z`) : el(48, -718, 23, hgt * 0.7); piece(mp, "#5a1410", { sh: 0, edge: 0 }); c.save(); c.clip(mp); c.fillStyle = "#fff8ea"; c.fillRect(10, -738, 80, 14); c.fillStyle = "#d4574a"; c.fill(el(46, -714 + hgt, 24, 12)); c.restore(); if (L.lip) { c.strokeStyle = lip; c.lineWidth = 7; c.stroke(mp); } }
	else { c.save(); c.strokeStyle = lip; c.lineWidth = L.lip ? 10 : 7; c.lineCap = "round"; c.beginPath(); const q = { happy: 20, proud: 20, sly: 14, sad: -20, worried: -14, angry: -14, bored: 0 }[m] ?? 0; c.moveTo(18, -722 - q * 0.4); c.quadraticCurveTo(46, -722 + q, 80, -724 - q * 0.4 - (m === "sly" ? 10 : 0)); c.stroke(); c.restore(); }
	if (L.stache) piece("M 50 -752 Q 20 -758 2 -732 Q 26 -728 50 -738 Q 74 -728 98 -734 Q 84 -758 50 -752 Z", L.hc, { sh: 0.4 });
	// hats
	if (typeof L.hat === "function") L.hat();
	if (L.hat === "cloche") { piece("M -112 -852 Q -112 -992 12 -992 Q 112 -988 116 -862 Q 0 -902 -112 -852 Z", L.hatc); piece("M -112 -884 Q 0 -930 115 -892 L 116 -868 Q 0 -906 -112 -860 Z", C.cream, { sh: 0.4 }); piece(el(-62, -900, 28), C.gold, { sh: 0.6 }); piece(el(-62, -900, 11), C.cream, { sh: 0.3 }); }
	if (L.hat === "pill") { piece("M -74 -925 L -64 -992 Q 10 -1014 78 -988 L 84 -920 Q 10 -950 -74 -925 Z", L.hatc); piece("M -73 -946 Q 10 -970 82 -942 L 83 -930 Q 10 -957 -74 -933 Z", C.cream, { sh: 0.4 }); }
	if (L.hat === "flat") { piece("M -114 -872 Q -128 -975 10 -978 Q 110 -972 118 -890 L 110 -880 Q 0 -912 -114 -872 Z", L.hatc); piece("M 30 -900 Q 110 -912 156 -872 Q 100 -866 38 -876 Z", L.hatc); }
	if (L.hat === "fedora") { piece("M -84 -888 L -72 -990 Q -20 -1012 8 -990 Q 40 -1012 84 -984 L 94 -888 Z", L.hatc); line([[-82, -902], [92, -902]], 28, C.gold, { cap: "butt" }); piece("M -150 -880 Q 0 -912 160 -884 Q 80 -856 0 -862 Q -90 -858 -150 -880 Z", L.hatc); }
	if (L.phones) { c.save(); shadow(0.6); c.strokeStyle = C.cream; c.lineWidth = 16; c.beginPath(); c.arc(4, -846, 114, 1.05 * Math.PI, 1.75 * Math.PI); c.stroke(); c.restore(); piece(rr(-108, -826, 46, 78, 20), C.red); }
}
// a shopper pushing the folding cart: hands on its handle
function pusher(who, x, y, s, o = {}) {
	const w = o.walk ?? 0, d = o.dir || 1;
	person(who, x, y, s, { lean: 0.07, ...o, walk: w, h1: [168, -474], h2: [182, -486], b1: 1, b2: 1 });
	at(x, y, [s * d, s], 0, () => (o.modern ? modernCart : cart)(430, 0, 0.98, { n: o.n ?? 5, n2: o.n2 ?? 3, roll: w * 1.6 }));
}

// ---------- finish: paper grain, vignette, captions ----------
const grain = (() => { const o = document.createElement("canvas"); o.width = W; o.height = H; const g = o.getContext("2d"), d = g.createImageData(W, H); let s = 7; for (let i = 0; i < d.data.length; i += 4) { s = (s * 16807) % 2147483647; const y = floor(i / 4 / W), v = 128 + ((s / 2147483647) - 0.5) * 52 + sin(y * 0.9 + (i / 4 % W) * 0.013) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); return o; })();
function finish() {
	c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "soft-light"; c.globalAlpha = 0.55; c.drawImage(grain, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "multiply";
	const g = c.createRadialGradient(540, 860, 620, 540, 960, 1240); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(1, "rgba(120,105,95,1)"); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
}

// ---------- running a reel ----------
// <name>.js gives SH (one drawing function per shot, called with seconds into the shot and into the reel) and REEL (shots, sounds, captions).
// setup() gets the spoken lines [{id, start, end, words: [{w, s, e}]}] in reel seconds; T(id, word) is when a word is said.
let lines, total, shots, caps;
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
function T(id, word) { const l = lines.find((l) => l.id === id); if (!word) return l.start; const w = l.words.find((w) => norm(w.w) === word); if (!w) throw new Error(`${id}: no word "${word}"`); return w.s; }
const talkAt = (t) => { const w = lines.flatMap((l) => l.words).find((w) => t >= w.s && t < w.e); return w ? 0.25 + 0.6 * abs(sin(t * 17)) : 0; };
const blink = (t, k = 0) => (t + k * 0.77) % 2.9 < 0.11;
const cam = (z, x, y, r = 0) => { c.translate(540, 900); c.rotate(r); c.scale(z, z); c.translate(-x, -y); };
const shake = (t, a, d = 0.35, n = 16) => { const k = 1 - seg(t, a, a + d); if (t >= a && k > 0) c.translate(n * k * sin(t * 90), n * k * cos(t * 71)); };

function setup(L, dur) {
	lines = L; total = dur; const a = (id, w, d = -0.08) => T(id, w) + d, S = (t, f, v) => [max(0, t), `assets/sounds/${f}.wav`, v];
	shots = REEL.shots(a); caps = L.flatMap((l) => group(l.words.slice(0, REEL.captionOnly?.[l.id])));
	const sfx = REEL.sounds(S, a); for (const [t, , k] of shots) if (k && k !== "cut") sfx.push([max(0, t - 0.05), "whoosh", 0.35]);
	return { sfx, music: REEL.music, musicVolume: REEL.musicVolume ?? 0.07, shots: shots.map(([t, n]) => [t, n]) };
}
function group(ws) { const out = []; let g = []; ws.forEach((w, i) => { g.push(w); const len = tw(g.map((x) => x.w).join(" "), 84); if (/[.,!?:]$/.test(w.w) || g.length === 4 || i === ws.length - 1 || len + tw(" " + (ws[i + 1]?.w || ""), 84) > 830) { out.push(g); g = []; } }); return out; }
function captions(t) {
	const slip = new Set((REEL.slip || "").split(" "));
	const i = caps.findIndex((g, i) => t >= g[0].s - 0.05 && t < min(caps[i + 1]?.[0].s - 0.05 || total, g.at(-1).e + 0.35)); if (i < 0) return;
	const g = caps[i], sp = 26, ws = g.map((w) => tw(w.w, 84)), len = ws.reduce((a, b) => a + b, 0) + sp * (g.length - 1); let x = 540 - len / 2;
	g.forEach((w, j) => { const k = pop(t, w.s - 0.05, 0.16), hot = slip.has(norm(w.w)); if (k > 0) at(x + ws[j] / 2, 1530, 0.7 + 0.3 * k, hot ? -0.025 : 0, () => { if (hot) { const a = ws[j] / 2 + 16; piece(`M ${-a} -58 L ${a - 6} -64 L ${a + 5} -20 L ${a - 4} 22 L ${a + 3} 58 L ${-a + 8} 62 L ${-a - 5} 18 Z`, C.gold); text(w.w, 0, 4, 84, C.ink); } else text(w.w, 0, 4, 84, C.cream, { stroke: C.ink }); }); x += ws[j] + sp; });
}
function frame(t) {
	let i = shots.length - 1; while (i && t < shots[i][0]) i--; const [s, name, tr] = shots[i], k = seg(t, s, s + 0.2), run = (j) => { c.save(); SH[shots[j][1]](t - shots[j][0], t); c.restore(); };
	c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; noShadow();
	if (tr && tr !== "cut" && k < 1) { run(i - 1); const o = 1 - out(k); c.save(); c.translate(tr === "left" ? o * W : 0, tr === "up" ? o * H : 0); c.save(); c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 60; c.fillStyle = "#000"; c.fillRect(0, 0, W, H); c.restore(); c.beginPath(); c.rect(0, 0, W, H); c.clip(); run(i); c.restore(); } else run(i);
	captions(t); finish(); return cv.toDataURL("image/jpeg", 0.95).slice(23);
}
