// Ejecutar: node tests/test_logica.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const leer = f => fs.readFileSync(path.join(__dirname, '..', 'app', f), 'utf8');
const { DEF, LES, MED, byId, opts, banned, startN, build, advise } = new Function(
  leer('data.js') + leer('logic.js') + ';return {DEF,LES,MED,byId,opts,banned,startN,build,advise}')();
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
console.log('Pruebas correctas');
