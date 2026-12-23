// The shopping cart reel: its shots, sounds and caption settings. The spoken lines are in shopping-cart.json.
// puppet strings from a pusher's head and hands up to a control bar at (bx, by)
function strings(x, y, s, bx, by, d = 1) { for (const [hx, hy, k] of [[8, -960, 0], [176, -486, 90], [-20, -600, -90]]) line([[x + hx * s * d, y + hy * s], [bx + k * s, by]], 3.5, "rgba(250,240,214,.9)", { sh: 0.4 }); }
function bar(x, y, s, r = 0) { at(x, y, s, r, () => { piece(rr(-130, -15, 260, 30, 12), C.wood); piece(rr(-18, -62, 36, 124, 12), C.tan); }); }

const SH = {
	// 01: a normal shopper... on strings
	hookStore(l, t) {
		cam(1.06 + l * 0.02, 540, 900 - 10 * l); const w = t * 6.4; store(t * 300);
		at(0, 0, 1, 0, () => lamp(760, 170)); 
		pusher("otis", 640, 1290, 0.62, { walk: w + 1.4, eye: [0.8, 0] }); strings(640, 1290, 0.62, 650, -400);
		pusher("rose", 235, 1425, 0.98, { walk: w, mood: "happy", eye: [0.9, 0.1], blink: blink(t, 1.6) }); strings(235, 1425, 0.98, 300, -600);
	},
	hookPuppeteer(l, t) {
		rays(C.red, C.rust, 540, 700, t * 0.12); const k = pop(l, 0, 0.35), up = (1 - k) * -500, w = t * 6.4;
		at(540, 1500 + up * 0.6, 1.5, sin(t * 2) * 0.012, () => person("goldman", 0, 0, 1, { bust: 1, mood: "sly", talk: 0, eye: [-0.2, 0.9], h1: [-250, -440 + 20 * sin(t * 5)], h2: [285, -440 - 20 * sin(t * 5)], b1: -1, b2: 1, head: 0.06 }));
		piece("M -60 960 L 1140 960 L 1140 2300 L -60 2300 Z", C.deep, { sh: 1.4 }); floorTiles(1010, "#efe2c0", "#255c55", t * 90);
		[["walt", 115], ["pearl", 625]].forEach(([p, x], i) => { const s = 0.5, dy = 12 * sin(t * 5 + i * 3), bx = [165, 965][i], by = 850 + (i ? -30 : 30) * sin(t * 5) * 0.8; strings(x, 1400, s, bx, by); bar(bx, by, 0.95, 0.12 * sin(t * 5 + i * 3)); pusher(p, x, 1400 + min(0, dy) * 0.4, s, { walk: w + i * 1.3, eye: [0.8, 0], blink: blink(t, i) }); });
		for (let i = 0; i < 16; i++) { const y = ((t - T("01", "pay")) * (760 + 300 * rnd(i)) - rnd(i + 40) * 900) - 80; if (y > -80 && y < 2000) coin(60 + rnd(i + 9) * 960, y, 0.9, t * 7 + i); }
	},
	// 02
	street(l, t) {
		cam(1.02 + 0.05 * l, 540, 900 - 20 * l); fill("#a9cfc0"); piece(el(880, 330, 120), "#f7dc94", { sh: 0.6 }); 
		for (const [x, y, s] of [[180, 260, 1], [620, 180, 0.7]]) at(x + t * 14, y, s, 0, () => piece("M -130 40 Q -150 -20 -80 -25 Q -50 -90 20 -60 Q 90 -80 95 -15 Q 150 0 125 40 Z", C.cream));
		for (const [x, h, col] of [[-90, 700, "#7fa695"], [130, 860, "#729a8a"], [760, 800, "#7fa695"], [960, 620, "#729a8a"]]) piece(rr(x, 1300 - h, 240, h), col, { sh: 0.8, pat() { c.fillStyle = "rgba(255,236,180,.5)"; for (let i = 0; i < 24; i++) c.fillRect(x + 28 + (i % 4) * 54, 1340 - h + floor(i / 4) * 90, 26, 44); } });
		piece(rr(110, 620, 860, 700, 6), "#b4552f", { pat() { c.fillStyle = "rgba(60,16,4,.18)"; for (let r = 0; r < 18; r++) for (let i = 0; i < 12; i++) c.fillRect(110 + i * 84 + (r % 2) * 42, 620 + r * 40, 78, 5); } });
		piece(rr(160, 880, 440, 370, 6), "#ffe3a0"); for (let i = 0; i < 6; i++) at(205 + i * 70, 1240, 1.15, 0, () => item(["can", "box", "milk", "can", "jar", "milk"][i], i)); piece(rr(150, 1240, 460, 30, 6), C.wood); piece(rr(670, 880, 230, 440, 6), C.deep); piece(rr(700, 910, 170, 220, 4), "#ffe3a0"); piece(el(690, 1150, 11), C.gold);
		for (let i = 0; i < 10; i++) piece(`M ${120 + i * 84} 800 h 84 l 0 95 q -42 44 -84 0 Z`, i % 2 ? C.cream : C.teal, { sh: 0.8 });
		piece(rr(90, 640, 900, 150, 14), C.deep, { sh: 1.3 }); text("STANDARD FOOD", 540, 718, 84, C.gold, { sh: 0.5 });
		piece(rr(-300, 1320, 1700, 90), "#d9c9a0"); piece(rr(-300, 1400, 1700, 900), "#6b6a5e");
		const k = out(seg(l, 0.15, 0.95)); person("goldman", lerp(1250, 800, k), 1400, 0.62, { dir: -1, walk: k < 1 ? l * 9 : null, mood: "happy", talk: 0, eye: [0.3, 0], blink: blink(t), h1: k < 1 ? undefined : [130, -760 + 24 * sin(t * 11)], h2: k < 1 ? undefined : [100, -400], b1: 1 });
		at(300, 330, pop(l, 0.25), -0.05, () => { piece(rr(-215, -80, 430, 160, 10), C.cream); text("1936", 0, 6, 128, C.red); });
	},
	heavy(l, t) {
		const D = T("02", "heavy") - 0.05, l0 = T("02", "sees"), g = seg(t, l0, D); shake(t, D, 0.4, 22); cam(1.04 + g * 0.1, 540, 930); rays(C.gold, "#dfa12b", 540, 1000, 0.2 + t * 0.05);
		piece(rr(-300, 1390, 1700, 900), "#b77c2c"); const drop = bounce(seg(t, D, D + 0.22)), n = floor(g * 7.9), sag = eio(g), bx = 700, by = lerp(870 + sag * 190, 1262, drop);
		person("ida", 440, 1400, 1.0, { mood: t > D ? "shocked" : g > 0.35 ? "worried" : "happy", eye: [0.9, 0.7], lean: 0.05 + sag * 0.2 - drop * 0.24, h1: drop ? [130, -690] : [240, -470 + sag * 150], h2: drop ? [200, -720] : [262, -470 + sag * 150], head: sag * 0.1 });
		at(bx, by, 1.12 + sag * 0.06, drop ? 0 : sin(t * 40) * 0.02 * sag, () => basket(250, 125, { n, handle: 116, col: C.cream }));
		for (let i = 0; i < 7; i++) { const a = l0 + ((i + 1) / 7.9) * (D - l0) - 0.24, k = seg(t, a, a + 0.24); if (k > 0 && k < 1) at(bx + (rnd(i) - 0.5) * 90, lerp(-150, by + 40, k * k), 1.15, (1 - k) * 0.5, () => item(FULL[i][0], FULL[i][2])); }
		if (t > D) for (let i = 0; i < 7; i++) { const q = seg(t, D + 0.1, D + 0.55); at(bx + (i - 3) * 62 * (0.6 + q), 1400 - 70 * sin(q * 3.1) * rnd(i + 2), 1 - q, 0, () => piece(el(0, 0, 44, 34), "#e9cf95")); }
	},
	// 03
	office(l, t) {
		cam(1.03 + 0.05 * l, 560, 900); fill("#1b2f45"); c.fillStyle = "#213a55"; for (let x = -100; x < 1200; x += 110) c.fillRect(x, -300, 52, 1700);
		piece(rr(90, 330, 330, 420, 10), "#0f1c2c"); piece(rr(110, 350, 290, 380, 4), "#33567c", { sh: 0 }); piece(el(320, 450, 46), "#fbeebc", { sh: 0 }); line([[255, 350], [255, 730]], 14, "#0f1c2c"); line([[110, 540], [400, 540]], 14, "#0f1c2c"); for (let i = 0; i < 7; i++) { c.fillStyle = "#fff6d0"; c.fill(el(130 + rnd(i) * 250, 370 + rnd(i + 5) * 330, 4)); }
		piece(rr(-300, 1330, 1700, 900), "#50331f"); const g = c.createLinearGradient(0, 200, 0, 1400), on = pop(t, T("03", "folding"), 0.2); g.addColorStop(0, `rgba(255,235,170,${0.55 * on})`); g.addColorStop(1, `rgba(255,235,170,${0.16 * on})`); c.fillStyle = g; c.beginPath(); c.moveTo(760, -300); c.lineTo(840, -300); c.lineTo(1050, 1400); c.lineTo(550, 1400); c.fill(); c.fillStyle = `rgba(255,235,170,${0.35 * on})`; c.fill(el(800, 1400, 250, 40));
		chair(805, 1405, 0.95 + 0.06 * on);
		person("goldman", 270, 1405, 0.95, { mood: on ? "shocked" : "bored", eye: on ? [0.95, 0.35] : [0, 0.6], h1: on ? [110, -560] : [100, -690], h2: on ? [180, -560] : [70, -420], lean: 0.06 * on, talk: on ? 0.7 : 0 });
		if (on) for (const q of [-0.9, -0.5, -0.1]) line([[300 + 170 * cos(q - 1), 640 + 170 * sin(q - 1) - 20], [300 + (170 + 60 * on) * cos(q - 1), 620 + (170 + 60 * on) * sin(q - 1)]], 13, C.gold, { sh: 0.6 });
	},
	invent(l, t) {
		const B = T("03", "basket"), Wh = T("03", "wheels"), G = T("03", "genius"), done = t >= G;
		shake(t, G, 0.3, 14); cam(done ? 1.06 + 0.1 * pop(t, G) : 1 + 0.03 * l, 540, 900);
		if (done) rays(C.teal, "#2b9184", 540, 1050, t * 0.5); else { fill("#24507d"); c.strokeStyle = "rgba(255,255,255,.13)"; c.lineWidth = 3; for (let i = -10; i < 40; i++) { c.beginPath(); c.moveTo(i * 60, -400); c.lineTo(i * 60, 2400); c.moveTo(-400, i * 60); c.lineTo(1500, i * 60); c.stroke(); } }
		const s = 1.5, x = 560, y = 1400, m = pop(t, G, 0.25);
		if (!done) { chair(x, y, s); const b = bounce(seg(t, B, B + 0.3)); if (t > B) at(x + 15 * s, lerp(-300, y - 455 * s, b), s, 0, () => basket(290, 122));
			const wk = pop(t, Wh, 0.25); if (wk > 0) { at(x - 135 * s, y - 20, wk, 0, () => wheel(0, 0, 52, t * 9)); at(x + 150 * s, y - 16, wk, 0, () => wheel(0, 0, 42, t * 9)); } }
		else { cart(x, y, s * (0.8 + 0.2 * m), { n: 0, roll: t * 5 }); for (let i = 0; i < 18; i++) { const q = i * 0.35, d = 300 + 620 * out(seg(t, G, G + 0.6)); at(560 + d * cos(q), 1000 + d * sin(q), 1, q + t * 4, () => piece(rr(-16, -9, 32, 18, 3), [C.gold, C.cream, C.red][i % 3], { sh: 0.6 })); } }
	},
	// 04
	opening(l, t) {
		const N = T("04", "nobody"), sad = t >= N - 0.1; cam(1.02 + 0.03 * l, 540, 900); store(120); 
		for (let i = 0; i < 9; i++) piece(`M ${-40 + i * 140} ${330 + 60 * sin(((i + 0.5) / 9) * 3.14)} l 110 6 l -56 120 Z`, [C.red, C.gold, C.cream][i % 3], { sh: 0.8 }); 
		at(300, 640, pop(l, 0.05), -0.04, () => { piece(rr(-215, -175, 430, 350, 14), C.cream); piece("M -215 -161 Q -215 -175 -201 -175 L 201 -175 Q 215 -175 215 -161 L 215 -75 L -215 -75 Z", C.red, { sh: 0 }); text("JUNE 1937", 0, -122, 62, C.cream); text("4", 0, 62, 230, C.ink); });
		const e = [["rose", 0], ["walt", 1.05]]; e.forEach(([p, d]) => { const x = 1300 - (l - 0.25 - d) * 640; if (x < 1400 && x > -400) { person(p, x, 1270, 0.72, { dir: -1, walk: l * 9 + d * 3, mood: "proud", head: -0.12, h2: [110, -420], h1: [60, -440] }); at(x - 85, 960, 0.72, 0, () => basket(210, 105, { n: 4, handle: 80, col: C.tan })); } });
		[0, 1, 2].forEach((i) => cart(180 + i * 165, 1400, 0.72, {}));
		person("goldman", 850, 1405, 0.95, { dir: -1, mood: sad ? "sad" : "happy", talk: sad ? 0 : 0.6, eye: sad ? [0.6, 0.5] : [0.5, -0.1], h1: sad ? [30, -360] : [250, -640 + 16 * sin(t * 14)], h2: sad ? [60, -360] : [-110, -860], b2: -1, lean: sad ? 0.08 : -0.03, head: sad ? 0.16 : 0 });
		const wb = seg(t, N + 0.35, N + 0.95); if (wb) { const y = lerp(-60, 830, out(wb)) + 10 * sin(t * 5); line([[345, -400], [345, y]], 4, C.cream); piece(el(345, y, 26, 30), C.ink); for (const d of [-1, 1]) for (let i = 0; i < 4; i++) line([[345, y], [345 + d * 38, y - 26 + i * 14], [345 + d * 52, y - 6 + i * 16]], 5, C.ink); c.fillStyle = "#fff"; c.fill(el(337, y + 6, 6)); c.fill(el(353, y + 6, 6)); }
	},
	// 05
	weak(l, t) {
		cam(1.1 + 0.05 * l, 540, 880, 0.02 * sin(t * 2)); rays("#2f6f86", "#3a8098", 540, 900, -t * 0.15); piece(rr(-300, 1400, 1700, 900), "#1f4c5e"); const j = sin(t * 46) * 5, Wk = T("05", "weak");
		person("walt", 430 + j * 0.6, 1410, 1.06, { mood: t > Wk ? "worried" : "angry", eye: [0.9, -0.2], h1: [-190 , -835 + j], b1: 1, h2: [250, -780 - j], b2: -1, lean: j * 0.002, talk: t < Wk ? talkAt(t) : 0 });
		for (let i = 0; i < 3; i++) at(712 + j * (1 + i * 0.7), 515 - i * 128 - 0 + 40, 1, j * 0.004 * (i + 1), () => basket(270, 118, { n: 6, col: C.cream }));
		for (let i = 0; i < 5; i++) { const q = (l * 1.6 + i * 0.2) % 1; at(500 + (i - 2) * 130, 520 + q * 260 - 160 * sin(q * 3), 0.9 * (1 - q * 0.5), 0, () => piece("M 0 -26 Q 22 6 0 18 Q -22 6 0 -26 Z", "#bfe8f2", { sh: 0.5 })); }
	},
	// 06
	buggy(l, t) {
		const K = T("06", "buggy"), k = seg(t, K - 0.02, K + 0.5), q = pop(l, T("06", "ive") - T("06") - 0.12); shake(t, K, 0.25, 12); cam(1.04, 540, 900); rays("#7c3556", "#8d4166", 380, 900, t * 0.1); piece(rr(-300, 1400, 1700, 900), "#562340");
		const kick = seg(t, K - 0.18, K) * (1 - seg(t, K + 0.3, K + 0.6));
		buggy(780 + 900 * k, 1400 - 900 * k * (1 - k * 0.35), 1.02, k * 4.2, t * 3);
		person("pearl", 330, 1405, 0.98, { mood: "angry", talk: t > T("06", "ive") - 0.05 ? talkAt(t) : 0, eye: [0.8, 0.1], h1: [205 + 25 * sin(t * 9), -690 - 30 * kick], b1: 1, h2: k > 0 ? [230, -640] : [190, -520], walk: kick ? 1.57 * kick : null, lean: -0.12 * kick });
		speech(610, 235, 800, 290, [-120, -190], q); if (q >= 0.9) { const ws = lines.find((x) => x.id === "06").words.slice(4); let row = [[]], x = 0; for (const w of ws) { const wd = tw(w.w + " ", 68); if (x + wd > 700) row.push([]), (x = 0); row.at(-1).push([w, x, wd]); x += wd; } row.forEach((r, i) => { const len = r.reduce((a, b) => a + b[2], 0); for (const [w, wx] of r) if (t >= w.s - 0.05) text(w.w, 610 - len / 2 + wx + 8, 239 + (i - (row.length - 1) / 2) * 84, 68, /last|buggy/i.test(w.w) ? C.red : C.ink, { a: "left" }); }); }
	},
	// 07
	ad(l, t) {
		const X = T("07", "total"), Li = T("07", "lie"), pk = out(seg(t, X - 0.1, X + 0.25)); shake(t, Li + 0.06, 0.35, 24); cam(1.02 + 0.03 * l, 540, 900); rays(C.deep, "#185049", 540, 900, t * 0.08);
		person("goldman", 520, 1640, 1.45, { bust: 1, mood: pk ? "sly" : "happy", eye: pk ? [sin(t * 9) > 0 ? 1 : -1, 0.1] : [0.4, 0.2], h1: [-420, -400], h2: [420, -400], b1: -1 });
		const k = back(seg(l, 0, 0.35)); at(540, lerp(1900, 960, k) + 210 * pk, 1, (1 - k) * 2 - 0.02, () => {
			piece(rr(-430, -520, 860, 1010, 6), "#ece2c6", { sh: 1.6 }); piece(rr(-430, -520, 430, 1010, 6), "rgba(120,90,50,.07)", { sh: 0, edge: 0 }); text("ADVERTISEMENT", 0, -466, 44, C.ink, { w: 700 }); line([[-390, -426], [390, -426]], 6, C.ink); line([[-390, -414], [390, -414]], 2, C.ink);
			text("“No Basket", 0, -335, 84, C.ink); text("Carrying Plan”", 0, -236, 84, C.ink); text("met with", 0, -140, 56, C.ink, { w: 400 }); c.fillStyle = C.gold; const hl = seg(t, T("07", "love") - 0.1, T("07", "love") + 0.35); c.fillRect(-385, -96, 770 * hl, 200); text("INSTANT", 0, -42, 100, C.red); text("APPROVAL", 0, 56, 100, C.red);
			for (const d of [-1, 1]) for (let i = 0; i < 9; i++) line([[d * 215 - 165, 150 + i * 34], [d * 215 + 165 - rnd(i + d) * 60, 150 + i * 34]], 9, "rgba(30,40,35,.33)", { cap: "butt" });
			const st = seg(t, Li - 0.08, Li + 0.06); if (st) at(20, 30, 3 - 2 * st * st, -0.2, () => { c.globalAlpha = st; c.strokeStyle = C.red; c.lineWidth = 24; const b = rr(-300, -170, 600, 340, 26); c.fillStyle = "rgba(246,236,210,.94)"; c.fill(b); c.stroke(b); text("LIE!", 0, 12, 260, C.red); });
		});
		for (const d of [-1, 1]) hand(540 + d * 440, lerp(1900, 1010, k) + 210 * pk, 1.7, d < 0 ? 0 : Math.PI, LOOKS.goldman.skin, null);
	},
	// 08
	casting(l, t) {
		cam(1.02 + 0.04 * l, 540, 900); fill("#2a1420"); piece(rr(-300, 1250, 1700, 900), "#9b6238"); for (let i = 0; i < 9; i++) line([[-200 + i * 180, 1250], [-460 + i * 230, 1950]], 5, "rgba(50,20,8,.35)");
		const g = c.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, "rgba(255,238,180,.42)"); g.addColorStop(1, "rgba(255,238,180,.12)"); c.fillStyle = g; c.beginPath(); c.moveTo(620, -300); c.lineTo(760, -300); c.lineTo(1080, 1380); c.lineTo(300, 1380); c.fill(); c.fillStyle = "rgba(255,238,180,.3)"; c.fill(el(690, 1370, 390, 60));
		curtain(out(seg(l, 0, 0.4)) * 0.0 + 0.62); 
		at(620, 420, pop(l, 0.05), 0, () => { piece(rr(-330, -95, 660, 190, 16), C.gold); piece(rr(-308, -73, 616, 146, 8), C.ink, { sh: 0 }); text("CASTING CALL", 0, 4, 60, C.gold); for (let i = 0; i < 12; i++) { c.fillStyle = (i + floor(t * 8)) % 2 ? "#fff3c4" : "#b98322"; c.fill(el(-308 + i * 56, -84, 8)); c.fill(el(-308 + i * 56, 84, 8)); } });
		[["hank", "men", 570], ["pearl", "women", 740], ["otis", "women", 930]].forEach(([p, wd, x], i) => { const a = T("08", wd) - 0.1 + (i === 2 ? 0.15 : 0), k = pop(t, a, 0.3); if (k > 0) person(p, x, lerp(2300, 1350, k), 0.76, { mood: i === 1 ? "proud" : "happy", talk: 0.5, dir: i === 2 ? -1 : 1, h1: i === 1 ? [-30, -470] : [130, -820 + 14 * sin(t * 12 + i)], h2: i === 1 ? [190, -640] : [70, -420], b1: i === 1 ? -1 : 1 }); });
		person("goldman", 175, 1420, 0.92, { mood: "sly", talk: 0.6, eye: [0.9, -0.1], h1: [185, -740], h2: [120, -480] }); at(385, 742, 0.66, -0.1, () => { piece("M -70 -24 L 92 -78 L 92 78 L -70 24 Z", C.red); piece(el(92, 0, 20, 78), C.rust, { sh: 0.4 }); });
	},
	carousel(l, t) {
		cam(1.0 + 0.03 * l, 540, 900); rays("#e7b84a", "#eec566", 540, 620, t * 0.2, 18); piece(rr(-300, 1330, 1700, 900), "#a7662c"); const q = l * 1.35 + 0.4;
		piece(el(540, 1375, 560, 120), "#7a2417"); piece(el(540, 1335, 560, 120), C.red); piece(el(540, 1328, 520, 104), "#f0dfb8", { sh: 0 }); piece(rr(470, 560, 140, 770, 8), C.deep); for (let i = 0; i < 9; i++) line([[474, 620 + i * 90 - ((t * 60) % 90)], [606, 570 + i * 90 - ((t * 60) % 90)]], 16, C.gold, { cap: "butt" });
		const cast = ["hank", "pearl", "otis", "rose", "ida"].map((p, i) => { const a = q + (i / 5) * TAU; return [p, a, sin(a)]; }).sort((a, b) => a[2] - b[2]);
		for (const [p, a, z] of cast) { const s = 0.42 + 0.1 * z, x = 540 - 420 * cos(a), y = 1318 + 78 * z, d = z > 0 ? 1 : -1; line([[x + 60 * s * d, 560], [x + 60 * s * d, y]], 9, C.gold, { sh: 0.6 }); pusher(p, x - 175 * s * d, y, s, { dir: d, walk: t * 8 + a, eye: [0.8, 0], mood: "happy", blink: blink(t, a) }); }
		piece("M -40 560 Q 540 80 1120 560 Z", C.red, { sh: 1.4, pat() { c.fillStyle = C.cream; for (let i = -4; i < 5; i += 2) { c.beginPath(); c.moveTo(540, 230); c.lineTo(540 + i * 130 - 65, 620); c.lineTo(540 + i * 130 + 65, 620); c.fill(); } } });
		for (let i = 0; i < 12; i++) piece(`M ${-50 + i * 99} 545 h 99 v 40 q -50 60 -99 0 Z`, i % 2 ? C.gold : C.teal, { sh: 0.7 });
		const cl = pop(t, T("08", "all") - 0.15); if (cl > 0) at(540, 330, cl, 0, () => { piece(el(0, 0, 175), C.ink); piece(el(0, 0, 152), C.cream, { sh: 0 }); for (let i = 0; i < 12; i++) line([[132 * cos(i * TAU / 12), 132 * sin(i * TAU / 12)], [116 * cos(i * TAU / 12), 116 * sin(i * TAU / 12)]], 9, C.ink); const h = t * 11; line([[0, 0], [100 * sin(h), -100 * cos(h)]], 11, C.ink, { sh: 0.4 }); line([[0, 0], [66 * sin(h / 12 * 4), -66 * cos(h / 12 * 4)]], 15, C.red, { sh: 0.4 }); piece(el(0, 0, 14), C.gold); });
	},
	// 09
	peek(l, t) {
		cam(1.06, 540, 900); store(60, "#c96a3a", "#bb5c2f"); const look = sin(t * 5.2), S = T("09", "see") - 0.1, awe = t > S;
		person("ida", 300, 1770, 1.25, { bust: 1, mood: awe ? "shocked" : "worried", eye: [look, 0], head: look * 0.06, h1: [120, -430], h2: [150, -430] }); person("walt", 790, 1800, 1.25, { bust: 1, dir: -1, mood: awe ? "shocked" : "bored", eye: [-look, 0], head: -look * 0.06, h1: [120, -430], h2: [150, -430] });
		at(300 + 170, 1290, 1.2, 0, () => basket(230, 110, { n: 4, handle: 90, col: C.cream })); at(620, 1320, 1.2, 0, () => basket(230, 110, { n: 5, handle: 90, col: C.tan }));
		[["otis", 0, 1], ["rose", 0.5, -1], ["hank", 0.95, 1]].forEach(([p, d, dir]) => { const k = (l - 0.15 - d) * 1150; const x = dir > 0 ? -700 + k : 1780 - k; if (l > 0.15 + d) pusher(p, x, 1560, 0.72, { dir, walk: t * 10 + d, mood: "happy", eye: [0.8, 0] }); });
	},
	crowd(l, t) {
		cam(1.12 - 0.08 * out(seg(l, 0, 1.2)), 540, 900); fill(C.teal); c.fillStyle = "#1a6a61"; for (let i = 0; i < 18; i++) c.fillRect(-300 + i * 110, -400, 50, 2700); const P5 = ["ida", "hank", "pearl", "walt", "rose", "otis"];
		for (let r = 0; r < 5; r++) { const s = 0.42 + r * 0.085, y = 640 + r * 205, d = r % 2 ? -1 : 1, gap = 640 * s * 1.02, v = 210 + r * 40; piece(rr(-300, y - 8, 1700, 420), r % 2 ? "#e9d9b0" : "#dcc792", { sh: 0.8 }); const k = pop(l, 0.06 * r, 0.3); for (let i = -1; i < 1400 / gap; i++) { const x0 = i * gap + ((l * v) % gap), x = d > 0 ? x0 - 150 : W + 150 - x0; const id = i - floor((l * v) / gap); pusher(P5[(((id + r * 2) % 6) + 6) % 6], x, y + (1 - k) * 300, s, { dir: d, walk: t * 9 + i, mood: "happy", talk: (id + r) % 2 ? 0.7 : 0, eye: [0.7, 0], n: 7, n2: 3 }); } }
	},
	// 10
	rich(l, t) {
		cam(1.03, 540, 900); rays(C.plum, "#6d375d", 540, 1100, -t * 0.25, 16); const up = out(seg(l, 0, 0.7)), y = lerp(1800, 1130, up);
		for (let i = 0; i < 26; i++) { const a = (rnd(i) * 1.4 + t * 0.9) % 1.4, vx = (rnd(i + 7) - 0.5) * 900, py = 900 - 1500 * a + 1500 * a * a; coin(540 + vx * a, py, 0.8, t * 8 + i); }
		at(540, y + 5, 1.05, 0.02 * sin(t * 7), () => { person("goldman", -20, 110, 0.9, { bust: 1, mood: t > T("10", "multimillionaire") ? "proud" : "happy", talk: 0.75, h1: [-210, -830 + 20 * sin(t * 10)], h2: [230, -850 - 20 * sin(t * 10)], b1: 1, b2: -1 }); cart(-30, 420, 1.35, { n: 0, roll: t }); });
		for (let r = 0; r < 7; r++) for (let i = 0; i < 9 + r; i++) { const x = 540 + (i - (8 + r) / 2) * 98 + (rnd(r * 20 + i) - 0.5) * 30; at(x, lerp(2300, 1440 + r * 72 + abs(i - (8 + r) / 2) * 20, up), 1.15, (rnd(i + r * 7) - 0.5) * 0.5, () => { piece(el(0, 0, 62, 34), "#c98d22"); piece(el(0, -9, 58, 28), C.gold, { sh: 0, edge: 3 }); }); }
		const n = floor(out(seg(l, 0.1, 1.3)) * 1000000); piece(rr(170, 200, 740, 150, 22), C.ink); text("$" + n.toLocaleString("en-US") + (n === 1000000 ? "+" : ""), 540, 282, 100, C.gold);
	},
	// 11: today's shopper, then the strings
	today(l, t) {
		const R = T("11", "first") - 0.15, tilt = eio(seg(t, R, R + 0.55)), w = t * 6.4;
		c.save(); cam(lerp(1.3, 0.92, tilt), 540, lerp(1045, 560, tilt));
		fill("#dfeae6"); const sh = t * 300; for (let i = 0; i < 6; i++) { const x = ((i * 330 - sh * 0.5) % 1980 + 1980) % 1980 - 460; piece(rr(x, 560, 300, 640, 10), "#f5f7f2", { sh: 0.6 }); for (let r = 0; r < 3; r++) { for (let j = 0; j < 4; j++) at(x + 48 + j * 68, 745 + r * 195, 0.9, 0, () => item(["box", "jar", "milk", "can"][(i + r) % 4], j + r)); piece(rr(x, 745 + r * 195, 300, 14), "#a9bcb6", { sh: 0.4 }); } }
		piece(rr(-600, 1230, 2400, 1500), "#c3d3cd", { sh: 0 }); for (let i = -2; i < 9; i++) line([[i * 260 - (sh % 260), 1230], [i * 330 - ((sh * 1.27) % 330) - 160, 2000]], 6, "rgba(255,255,255,.6)");
		// Goldman above the ceiling
		piece(rr(-900, -1500, 2900, 1840), C.red, { sh: 1.5, pat() { c.fillStyle = C.rust; for (let i = 0; i < 16; i++) { const q = i / 16 * TAU + t * 0.12; c.beginPath(); c.moveTo(540, -260); c.lineTo(540 + 2000 * cos(q), -260 + 2000 * sin(q)); c.lineTo(540 + 2000 * cos(q + 0.2), -260 + 2000 * sin(q + 0.2)); c.fill(); } } });
		const Pd = T("11", "paid"), sw = 14 * sin(t * 5), bx = 540 - 175 * 1.15, by = 700 - 400 * 1.15 + sw;
		piece(rr(-900, 330, 2900, 70), "#9fb2ac", { sh: 1.4 });
		person("goldman", 540, 700, 1.15, { bust: 1, mood: t > Pd ? "sly" : "happy", eye: [-0.3, 0.9], blink: t > Pd + 0.25 && t < Pd + 0.5, h1: [-175, -400 + sw / 1.15], b1: -1, h2: [215, -690 + 10 * sin(t * 9)], b2: -1 }); coin(540 + 235 * 1.15, 700 - 745 * 1.15, 1.1, t * 5);
		c.globalAlpha = eio(seg(t, R + 0.05, R + 0.45)); strings(265, 1425, 0.92, bx, by); c.globalAlpha = 1; bar(bx, by, 1.05, 0.1 * sin(t * 5));
		pusher("maya", 265, 1425, 0.92, { modern: 1, walk: w, mood: t > Pd ? "shocked" : "happy", eye: t > Pd ? [0.3, -1] : [0.9, 0.1], blink: blink(t) }); c.restore();
	},
};
const REEL = {
	music: "assets/music/scheming-weasel-faster.mp3",
	slip: "pay stop heavy genius nobody weak total lie men women all everywhere too multimillionaire loved paid 1936 1937", // caption words shown on a paper slip
	captionOnly: { "06": 4 }, // line 06: only its first 4 words are captions, the rest is in the speech bubble
	shots: (a) => [[0, "hookStore"], [a("01", "pay", -0.18), "hookPuppeteer", "up"], [a("02"), "street", "left"], [a("02", "sees"), "heavy", "cut"], [a("03"), "office", "left"], [a("03", "basket", -0.16), "invent", "up"], [a("04"), "opening", "left"], [a("05"), "weak", "cut"], [a("06"), "buggy", "left"], [a("07"), "ad", "cut"], [a("08"), "casting", "up"], [a("08", "push", -0.12), "carousel", "left"], [a("09"), "peek", "left"], [a("09", "grab", -0.3), "crowd", "up"], [a("10"), "rich", "up"], [a("11"), "today", "left"]],
	sounds: (S, a) => [S(a("01", "pay"), "coin-clink", 0.5), S(a("02"), "bell-ring", 0.3), S(T("02", "heavy") + 0.1, "ground-rumble", 0.5), S(T("02", "heavy") + 0.1, "soft-thud", 0.9), S(a("03", "folding"), "lamp-flicker", 0.35), S(T("03", "basket") + 0.12, "soft-thud", 0.8), S(T("03", "wheels"), "squeak", 0.4), S(T("03", "genius"), "star", 0.5), S(T("04") + 0.05, "pop", 0.5), S(T("05", "weak"), "squeak", 0.35), S(T("06", "ive") - 0.1, "pop", 0.5), S(T("06", "buggy"), "fence-thump", 0.8), S(T("07", "lie"), "soft-thud", 1.1), S(T("08", "men") - 0.05, "pop", 0.45), S(T("08", "women") - 0.05, "pop", 0.45), S(T("08", "all"), "tick", 0.5), S(T("09", "carts") - 0.2, "squeak", 0.3), S(T("10") + 0.1, "coin-clink", 0.6), S(T("10") + 0.6, "coin-clink", 0.5), S(T("11", "first"), "stars", 0.35)],
};
