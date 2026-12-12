'use strict';
// Testes do modelo.js real (sem dependências): carrega o arquivo num contexto vm.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'modelo.js'), 'utf8'), ctx);
const { posicao, distancia, lerMapa, perguntas } = ctx;

const ORIGEM = { lat: -7.1195, lon: -34.845 };

test('posicao aceita latitude, longitude com espaços', () => {
  assert.deepStrictEqual({ ...posicao(' -7.1195 , -34.8450 ') }, { lat: -7.1195, lon: -34.845 });
});

test('posicao rejeita texto livre e separador errado', () => {
  assert.throws(() => posicao('João Pessoa'));
  assert.throws(() => posicao('-7.1195; -34.845'));
  assert.throws(() => posicao(''));
});

test('posicao rejeita coordenadas fora do mapa', () => {
  assert.throws(() => posicao('90, 0'));
  assert.throws(() => posicao('0, 181'));
});

test('distancia: mesmo ponto é zero', () => {
  assert.strictEqual(distancia(ORIGEM, ORIGEM), 0);
});

test('distancia: 1 grau de latitude ≈ 111.195 m', () => {
  const d = distancia({ lat: 0, lon: 0 }, { lat: 1, lon: 0 });
  assert.ok(Math.abs(d - 111195) <= 2, 'distância foi ' + d);
});

test('distancia é simétrica', () => {
  const b = { lat: -7.2, lon: -34.9 };
  assert.strictEqual(distancia(ORIGEM, b), distancia(b, ORIGEM));
});

function elemento(id, lat, tags) {
  return { type: 'node', id, lat, lon: -34.845, tags };
}

test('lerMapa ordena por proximidade e traduz estados', () => {
  const r = lerMapa({ elements: [
    elemento(2, -7.13, { name: 'Longe', wheelchair: 'limited' }),
    elemento(1, -7.12, { name: 'Perto', wheelchair: 'yes', 'toilets:wheelchair': 'no' }),
  ] }, ORIGEM, 'Farmácias');
  assert.deepStrictEqual(r.map(p => p.nome), ['Perto', 'Longe']);
  assert.strictEqual(r[0].access, 'Sim');
  assert.strictEqual(r[0].wc, 'Não');
  assert.strictEqual(r[1].access, 'Parcial');
  assert.strictEqual(r[1].wc, 'Não informado');
});

test('lerMapa deduplica elementos repetidos do Overpass', () => {
  const el = elemento(7, -7.12, { name: 'Farmácia A', wheelchair: 'yes' });
  const r = lerMapa({ elements: [el, el, { ...el }] }, ORIGEM, 'Farmácias');
  assert.strictEqual(r.length, 1);
});

test('lerMapa usa centro de ways e nome genérico sem name', () => {
  const r = lerMapa({ elements: [
    { type: 'way', id: 9, center: { lat: -7.12, lon: -34.845 }, tags: {} },
  ] }, ORIGEM, 'Bibliotecas');
  assert.strictEqual(r[0].nome, 'Bibliotecas sem nome no mapa');
  assert.strictEqual(r[0].id, 'way/9');
});

test('lerMapa descarta elemento sem coordenadas', () => {
  const r = lerMapa({ elements: [{ type: 'node', id: 3, tags: { name: 'Sem ponto' } }] }, ORIGEM, 'Clínicas');
  assert.strictEqual(r.length, 0);
});

test('lerMapa recusa resposta incompleta (remark)', () => {
  assert.throws(() => lerMapa({ elements: [], remark: 'runtime error' }, ORIGEM, 'Clínicas'));
  assert.throws(() => lerMapa({}, ORIGEM, 'Clínicas'));
});

test('perguntas lista só o que não consta como Sim', () => {
  const p = { access: 'Sim', wc: 'Não informado' };
  assert.deepStrictEqual(perguntas(p, ['access', 'wc']), ['Confirmar banheiro acessível (Não informado)']);
  assert.deepStrictEqual(perguntas({ access: 'Sim', wc: 'Sim' }, ['access', 'wc']), []);
  assert.deepStrictEqual(perguntas(p, []), []);
});
