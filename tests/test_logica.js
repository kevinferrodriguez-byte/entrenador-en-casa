// Ejecutar: node tests/test_logica.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const leer = f => fs.readFileSync(path.join(__dirname, '..', 'app', f), 'utf8');
const { DEF, LES, MED, byId, opts, banned, startN, build, advise, racha, records, avance, porGrupo, GRUPOS, EX, MAP, reciente, temaDe, TEMAS, leerSpotify } = new Function(
  leer('data.js') + leer('logic.js') + leer('clases.js') + leer('musica.js') + leer('cuerpo.js').split('const B3')[0] + ';return {DEF,LES,MED,byId,opts,banned,startN,build,advise,racha,records,avance,porGrupo,GRUPOS,EX,MAP,reciente,temaDe,TEMAS,leerSpotify}')();
const p = { ...DEF, edad: 30, peso: 70, est: 170 };

// Solo combinaciones posibles con 8 discos de 2,5 kg
assert.deepStrictEqual(opts('db2', p).map(o => o.kg), [2, 7, 12]);
assert.deepStrictEqual(opts('kb', p).map(o => o.kg), [2, 4.5, 7, 9.5, 12]);

// Ninguna rutina incluye ejercicios excluidos ni usa más discos de los que hay
for (let dias = 1; dias <= 6; dias++) for (const nivel of [1, 2, 3]) for (const [z] of [...LES, ...MED]) {
  const q = { ...p, nivel, ok: true, dias: [1, 2, 3, 4, 5, 6].slice(0, dias), les: [z] };
  for (const d of build(q).days) for (const { id } of d.items) {
    const e = byId[id], o = opts(e.eq, q);
    assert(!e.no.some(x => banned(q).has(x)), `${id} con ${z}`);
    if (o.length) assert(o[startN(e, q)].uso <= q.discos);
  }
}

// Sube de carga solo tras dos sesiones completas con esfuerzo controlado
const s = (r, rpe) => ({ ex: [{ id: 'goblet', v: 0, lo: 8, hi: 12, sets: [{ n: 3, r, rpe }] }] });
assert.strictEqual(advise(byId.goblet, 0, 3, p, [s(12, 7), s(12, 7)]).t, 'up');
assert.strictEqual(advise(byId.goblet, 0, 3, p, [s(12, 7)]).t, 'keep');
assert.strictEqual(advise(byId.goblet, 0, 3, p, [s(5, 10)]).t, 'down');

// Racha: el descanso no la rompe, una semana incompleta sí, y perdona un día por semana
const D = (m, d) => new Date(2026, m - 1, d, 10).getTime(), h = (...f) => f.map(ts => ({ ts, meta: 5, ex: [] })).reverse();
const buena = [D(11, 2), D(11, 3), D(11, 5), D(11, 6)];
assert.strictEqual(racha([], 5).dias, 0);
assert.strictEqual(racha(h(...buena), 5, D(11, 8)).dias, 4);
assert.strictEqual(racha(h(D(10, 30), ...buena, D(11, 9)), 5, D(11, 10)).dias, 6);
assert.strictEqual(racha(h(D(10, 30), D(11, 2), D(11, 3), D(11, 9)), 5, D(11, 10)).dias, 1);
assert.strictEqual(racha(h(D(10, 30), D(11, 2), D(11, 3), D(11, 9)), 5, D(11, 10)).mejor, 3);
assert.strictEqual(racha(h(D(12, 28), D(12, 29), D(12, 31), D(12, 31)), 5, D(12, 31)).dias, 3);
const g = (kg, r) => ({ ex: [{ id: 'goblet', v: 0, lo: 8, hi: 12, sets: [{ n: 3, kg, r, rpe: 7 }] }] });
assert.strictEqual(records(g(9.5, 11), [g(9.5, 10)]).length, 1);
assert.strictEqual(records(g(7, 15), [g(9.5, 10)]).length, 0);
assert.strictEqual(avance(byId.goblet, 0, 3, p, [g(9.5, 12)]).pct, 0.75);

// Énfasis por perfil, siempre editable
const ser = (q, f) => build(q).days.flatMap(d => d.items).filter(i => f(byId[i.id])).length;
const baja = e => e.pat === 'pierna' || e.pat === 'cadera', alta = e => e.pat === 'empuje' || e.pat === 'tiron';
for (let d = 1; d <= 6; d++) {
  const q = { ...p, dias: [1, 2, 3, 4, 5, 6].slice(0, d) }, M = { ...q, sexo: 'm' }, Ho = { ...q, sexo: 'h' };
  if (d > 1) { assert(ser(M, baja) > ser(Ho, baja), 'pierna ' + d); assert(ser(Ho, alta) > ser(M, alta), 'torso ' + d); }
  assert.deepStrictEqual(build({ ...M, enf: 'torso' }).days, build({ ...Ho }).days);
  for (const s of [M, Ho]) for (const pt of ['empuje', 'tiron', 'pierna', 'cadera', 'core']) assert(ser(s, e => e.pat === pt) > 0, pt + d + s.sexo);
}
// Sesión por grupo: respeta lesiones y trabaja el grupo pedido
for (const g in GRUPOS) for (const nivel of [1, 3]) for (const z of [null, ...LES.map(x => x[0]), ...MED.map(x => x[0])]) {
  const q = { ...p, nivel, les: z ? [z] : [], ok: true }, r = porGrupo(g, q, []);
  assert(!r.items.some(i => byId[i.id].no.some(x => banned(q).has(x))), g + z);
  if (!z) { assert(r.items.length >= 3, g); assert(new Set(r.items.map(i => i.id)).size === r.items.length); }
}
assert(EX.every(e => MAP[e.id]));
assert(reciente('pecho', [{ ts: Date.now() - 36e5, ex: [{ id: 'pisoDb' }] }]) && !reciente('piernas', [{ ts: Date.now() - 36e5, ex: [{ id: 'pisoDb' }] }]));
assert.strictEqual(temaDe({ sexo: 'm', color: 'auto' }), TEMAS.fucsia); assert.strictEqual(temaDe({ sexo: 'm', color: 'verde' }), TEMAS.verde);

const I = '2BZlf53rIEhHxcyN2ztmTV';
for (const u of [`https://open.spotify.com/playlist/${I}?si=abc`, `https://open.spotify.com/intl-es/playlist/${I}`, `spotify:playlist:${I}`]) assert.strictEqual(leerSpotify(u), 'playlist/' + I);
for (const u of ['', 'https://spotify.link/abc', `https://otro.com/playlist/${I}`, `https://open.spotify.com/playlist/${I}"><script>`.replace(I, 'x'), `https://open.spotify.com/user/${I}`]) assert.strictEqual(leerSpotify(u), null);
console.log('Pruebas correctas');
