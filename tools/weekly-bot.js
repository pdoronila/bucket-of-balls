// Plays the weekly course: node tools/weekly-bot.js <first week> <weeks> <seconds between clicks> [a save file for an All-Stars team] [how many of its best to skip]
const fs = require('fs');
(async () => {
  const { instance } = await WebAssembly.instantiate(fs.readFileSync(__dirname + '/../dist/range.wasm')); const e = instance.exports; e.__wasm_call_ctors?.();
  const p = e.blood_alloc(480000, 16) >>> 0, rd = n => [...new Float64Array(e.memory.buffer, p, n)];
  const [first = 2975, weeks = 8, pause = .4, file, skip = 0] = process.argv.slice(2);
  let home = e.g_new(1), team = [];
  if (file) { const s = JSON.parse(fs.readFileSync(file)); new Float64Array(e.memory.buffer, p, s.length).set(s); home = e.g_load(1, p, s.length); const n = e.g_all_stars(home, p, 1000), v = rd(n * 10); team = Array.from({ length: n }, (_, i) => v.slice(i * 10, i * 10 + 10)).sort((a, b) => b[9] - a[9]).slice(+skip, +skip + 5).map(x => x[0]); }
  for (let w = +first; w < +first + +weeks; w++) {
    new Float64Array(e.memory.buffer, p, 5).set(team.concat([0, 0, 0, 0, 0]).slice(0, 5));
    const h = e.g_play_week(home, w, p, team.length); const info = () => { e.g_info(h, p, 173); return rd(173); };
    let t = 0, next = 0, marks = [];
    for (;;) {
      e.g_step(h, 1 / 20, 0, 0); t += 1 / 20; if (t < next) continue; next = t + +pause;
      const v = info(); if (v[165] <= 0) { const s = v[166]; console.log(`week ${w} rule ${v[164]} score ${Math.round(s)} medal ${v[170]} goals ${v.slice(167, 170)} at 5m ${marks[0]} tool ${v[21]} help ${v[33]} robots ${v[56]} funnels ${v[115]} washer ${v[27]}`); break; }
      if (t > 300 && !marks.length) marks.push(Math.round(v[166]));
      const A = i => i < 6 ? 21 + i * 3 : i < 8 ? 38 + i * 3 : i < 9 ? 70 : 115, c = [];
      for (let i = 0; i < 10; i++) if (v[A(i) + 2] >= 0 && !(i == 5 && !v[33]) && !(i == 7 && !v[56]) && !(i == 8 && v[70] >= v[33])) c.push([v[A(i) + 2], () => e.g_buy(h, i)]);
      e.g_golfers(h, p, 460); const G = rd(460);
      for (let i = 0; i < G[0]; i++) { const g = G.slice(39 + i * 28, 67 + i * 28); for (let k = 0; k < 4; k++) if (g[20 + k] % 10000 >= 1000) e.g_train(h, i, k); if (g[11] < g[12] && !g[19]) { if (g[8] < 3 && v[164] != 6) c.push([G[6 + g[8] + 1], () => e.g_club(h, i, g[8] + 1)]); if (g[9] < 5) c.push([g[10], () => e.g_teach(h, i)]); } }
      c.sort((a, b) => a[0] - b[0]); if (c.length && v[0] >= c[0][0]) c[0][1]();
      if (v[21] >= 5) continue;
      const x = e.g_px(h), y = e.g_py(h), n = e.g_draw(h, -9, -9, -1e6, 1e6, p, 120000), f = new Float32Array(e.memory.buffer, p, n); let b = null, d = 1e9;
      for (let i = 0; i < n; i += 9) if (f[i] == 2 && Math.abs(f[i + 3] - 4.9) < .01) { const q = [f[i + 1] + 1, f[i + 2] + 1.2], r = Math.hypot(q[0] - x, q[1] - y); if (r < d) { d = r; b = q; } }
      if (v[1] >= v[2] || v[165] < 12 && v[1]) e.g_click(h, 672, 2340); else if (b) e.g_click(h, ...b);
    }
    e.g_free(h);
  }
})();
