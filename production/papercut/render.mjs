// Render the paper cut-out reel: node render.mjs <name> voice | sheet [sec,sec,...] | video | mix
// voice: speak <name>.json with the local Kokoro voice. sheet: one still per shot (or the given times). video: the MP4 in output/final. mix: redo only the sound of the last video.
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { existsSync, globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
const here = import.meta.dirname, root = path.join(here, "..", ".."), name = process.argv[2] || "", FPS = 30, RATE = 1.06; // RATE: raises the pitch a little and speeds up, as in the other reels
const voice = path.join(root, "production", "voices", name), work = path.join(root, "output", "papercut", name), ff = "/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg";
if (!/^[a-z0-9-]+$/.test(name) || !existsSync(path.join(here, `${name}.json`))) { console.error("node render.mjs <name> voice | sheet [times] | video | mix   (<name>.json and <name>.js are in production/papercut)"); process.exit(1); }
const lines = JSON.parse(readFileSync(path.join(here, `${name}.json`))), [mode, arg] = process.argv.slice(3);
mkdirSync(voice, { recursive: true }); mkdirSync(work, { recursive: true }); mkdirSync(path.join(root, "output/final"), { recursive: true });
if (mode === "voice") {
	execFileSync(path.join(os.homedir(), ".local/share/kokoro/bin/python"), [path.join(root, "production/scripts/kokoro-voice.py"), voice, "am_adam", "1.12"], { input: JSON.stringify(lines), stdio: ["pipe", "inherit", "ignore"] });
	process.exit();
}
// timeline: each clip is cut to its words, with a short breath between lines
const TEMPO = 1.07, K = RATE * TEMPO; let t = 0.1;
const timeline = lines.map((l) => {
	const ws = JSON.parse(readFileSync(path.join(voice, `${l.id}.mp3.words.json`))); if (ws.map((w) => w.w).join(" ") !== l.text) throw new Error(`${l.id}: the text changed, run "voice" again`);
	const from = Math.max(0, ws[0].s - 0.04), start = t, len = (ws.at(-1).e + 0.1 - from) / K; t += len + 0.13;
	return { id: l.id, start, end: start + len, from, words: ws.map((w) => ({ w: w.w, s: start + (w.s - from) / K, e: start + (w.e - from) / K })) };
});
const total = t + 0.55, frames = Math.round(total * FPS);
// headless Chrome over its own debugging protocol, so nothing needs installing
async function page() {
	const bin = globSync(path.join(os.homedir(), "Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-mac-*/chrome-headless-shell")).at(-1);
	const p = spawn(bin || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless", "--remote-debugging-port=0", "--allow-file-access-from-files", `--user-data-dir=${path.join(os.tmpdir(), `papercut-${process.pid}-${Math.random()}`)}`, `file://${here}/index.html?${name}`]);
	const url = await new Promise((ok, no) => { p.stderr.on("data", (d) => { const m = String(d).match(/ws:\/\/\S+/); if (m) ok(m[0]); }); p.on("exit", () => no(new Error("Chrome did not start"))); });
	const target = (await (await fetch(`http://${new URL(url).host}/json/list`)).json()).find((x) => x.type === "page"), ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((ok) => (ws.onopen = ok));
	let id = 0; const wait = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); wait.get(d.id)?.(d); wait.delete(d.id); };
	const send = (method, params = {}) => new Promise((ok, no) => { const late = setTimeout(() => { p.kill(); no(new Error(`Chrome gave no answer in 30 s: ${params.expression?.slice(0, 60)}`)); }, 30000); wait.set(++id, (d) => { clearTimeout(late); d.error ? no(new Error(d.error.message)) : ok(d); }); ws.send(JSON.stringify({ id, method, params })); });
	const run = async (expression) => { const { result: r } = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) { p.kill(); throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); } return r.result.value; };
	for (let i = 0; i < 100 && (await run(`typeof setup + document.readyState`)) !== "functioncomplete"; i++) await new Promise((r) => setTimeout(r, 50));
	const info = await run(`document.fonts.load("900 40px Superclarendon").then(() => setup(${JSON.stringify(timeline)}, ${total}))`);
	return { info, draw: async (s) => Buffer.from(await run(`frame(${s})`), "base64"), close: () => p.kill() };
}
if (mode === "sheet") {
	const p = await page(), ends = [...p.info.shots.slice(1).map((s) => s[0]), total], at = arg ? arg.split(",").map(Number) : p.info.shots.map(([s], i) => s + (ends[i] - s) * 0.72), began = Date.now();
	for (const [i, s] of at.entries()) writeFileSync(path.join(work, `s${String(i).padStart(2, "0")}.jpg`), await p.draw(s));
	p.close(); const cols = Math.min(6, at.length);
	execFileSync(ff, ["-v", "error", "-y", "-i", path.join(work, "s%02d.jpg"), "-frames:v", "1", "-vf", `trim=end_frame=${at.length},scale=${cols > 3 ? 360 : 640}:-2,tile=${cols}x${Math.ceil(at.length / cols)}`, path.join(work, "sheet.png")]);
	for (const l of timeline) console.log(l.id, l.words.map((w) => `${w.s.toFixed(1)} ${w.w}`).join("  ")); // when each word is said
	console.log(p.info.shots.map(([s, n]) => `${s.toFixed(2)} ${n}`).join("\n"), `\n${total.toFixed(2)}s, ${((Date.now() - began) / at.length).toFixed(0)} ms a frame`);
} else if (mode === "video" || mode === "mix") {
	const N = mode === "mix" ? 1 : 4, pages = await Promise.all(Array.from({ length: N }, page)), { sfx, music, musicVolume } = pages[0].info, silent = path.join(work, "silent.mp4");
	if (mode === "video") {
	const enc = spawn(ff, ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(FPS), "-i", "-", "-vf", "scale=out_range=tv,format=yuv420p", "-c:v", "libx264", "-crf", "16", "-preset", "medium", silent], { stdio: ["pipe", "inherit", "inherit"] });
	const done = new Promise((ok, no) => enc.on("exit", (code) => (code ? no(new Error(`ffmpeg ${code}`)) : ok())));
	for (let f = 0; f < frames; f += N) for (const b of await Promise.all(pages.slice(0, frames - f).map((p, i) => p.draw((f + i) / FPS)))) if (!enc.stdin.write(b)) await new Promise((r) => enc.stdin.once("drain", r));
	enc.stdin.end(); await done;
	}
	pages.forEach((p) => p.close());
	const ins = ["-i", silent], fl = [], out = path.join(root, "output/final", `${name}.mp4`); let n = 0;
	const add = (args, chain) => { ins.push(...args); fl.push(`[${++n}:a]${chain}[a${n}]`); };
	const missing = (f) => !existsSync(path.join(root, f)) && (console.warn(`left out, not on this computer: ${f}`), true); // sounds and music are not in git
	for (const l of timeline) add(["-i", path.join(voice, `${l.id}.mp3`)], `atrim=${l.from}:${l.from + (l.end - l.start) * K},asetpts=PTS-STARTPTS,asetrate=${24000 * RATE},aresample=48000,atempo=${TEMPO},afade=t=in:d=0.01,volume=1.6,aformat=channel_layouts=stereo,adelay=${Math.round(l.start * 1000)}:all=1`);
	for (const [s, file, v] of sfx) { const w = file === "whoosh"; if (!w && missing(file)) continue; add(w ? ["-f", "lavfi", "-t", "0.3", "-i", "anoisesrc=color=pink:r=48000:seed=4"] : ["-i", path.join(root, file)], `${w ? "bandpass=f=1100:w=900,afade=t=in:d=0.12,afade=t=out:st=0.12:d=0.18," : "atrim=0:2,"}aresample=48000,volume=${v},aformat=channel_layouts=stereo,adelay=${Math.round(s * 1000)}:all=1`); }
	if (music && !missing(music)) add(["-stream_loop", "-1", "-i", path.join(root, music)], `atrim=0:${total},aresample=48000,volume=${musicVolume},afade=t=out:st=${total - 0.5}:d=0.5`);
	// mix first, measure it, then one fixed gain up to -14 LUFS: loudnorm in a single pass kept moving the level and buried the first line
	const mix = path.join(work, "mix.wav");
	execFileSync(ff, ["-v", "error", "-y", ...ins, "-filter_complex", `${fl.join(";")};${fl.map((_, i) => `[a${i + 1}]`).join("")}amix=inputs=${n}:normalize=0[a]`, "-map", "[a]", "-c:a", "pcm_f32le", mix]);
	const { stderr } = spawnSync(ff, ["-hide_banner", "-i", mix, "-af", "ebur128=framelog=quiet", "-f", "null", "-"], { encoding: "utf8" }), loud = Number(stderr.match(/I:\s+(-?[\d.]+) LUFS/)[1]);
	execFileSync(ff, ["-v", "error", "-y", "-i", silent, "-i", mix, "-af", `volume=${-13.7 - loud}dB,alimiter=limit=0.8:level=0,aresample=48000`, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", String(frames / FPS), "-movflags", "+faststart", out]);
	console.log(`Rendered ${out}, ${(frames / FPS).toFixed(2)}s`);
} else console.log("unknown step: use voice, sheet, video or mix");
