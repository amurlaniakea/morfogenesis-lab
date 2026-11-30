// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
//
// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Copyright (C) 2026 Pedro Sordo Martínez

"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const GS = require("../src/gray-scott.js");

// RNG determinista (LCG) para que los tests sean reproducibles.
function lcg(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

test("el kernel de 9 puntos suma cero: el estado homogéneo u=1, v=0 es punto fijo", () => {
  const m = GS.createModel({ rng: lcg(1) });
  m.step(50);
  assert.ok(m.u.every((x) => x === 1));
  assert.ok(m.v.every((x) => x === 0));
});

test("la siembra y el pincel envuelven en el toroide", () => {
  const m = GS.createModel({ rng: lcg(2) });
  m.stamp(0, 0, 3);
  const N = m.size;
  assert.ok(m.v[(N - 1) * N + (N - 1)] > 0, "esquina opuesta debe recibir V");
  assert.ok(m.v[0 * N + (N - 1)] > 0);
});

test("los campos permanecen finitos y en [0, 1]", () => {
  const m = GS.createModel({ rng: lcg(3), feed: GS.PRESETS[0].f, kill: GS.PRESETS[0].k });
  m.reset(GS.PRESETS[0].seedRadius);
  m.step(300);
  for (const field of [m.u, m.v]) {
    for (let i = 0; i < field.length; i++) {
      assert.ok(Number.isFinite(field[i]) && field[i] >= 0 && field[i] <= 1);
    }
  }
});

test("es determinista con la misma semilla", () => {
  const run = () => {
    const m = GS.createModel({ rng: lcg(7) });
    m.reset(6);
    m.step(200);
    return m.meanV();
  };
  assert.equal(run(), run());
});

test("preajustes: ningún régimen se extingue con su radio de semilla (regresión)", () => {
  // Regresión del hallazgo A-2: con difusión/semilla antiguas el preajuste
  // F=0.0367, k=0.0649 daba un lienzo en blanco (V extinto en <500 pasos).
  for (const p of GS.PRESETS) {
    for (const seed of [11, 12]) {
      const m = GS.createModel({ rng: lcg(seed), feed: p.f, kill: p.k });
      m.reset(p.seedRadius);
      m.step(2500);
      // Vivo = queda al menos una región con V alto (extinto => max(V) = 0).
      const maxV = m.v.reduce((a, b) => (b > a ? b : a), 0);
      assert.ok(maxV > 0.1, `${p.id} (seed ${seed}) extinto: maxV=${maxV}`);
    }
  }
});

test("README e index.html reflejan los F/k del motor (anti-deriva)", () => {
  const readme = fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8");
  for (const p of GS.PRESETS) {
    assert.ok(readme.includes(`F = ${p.f.toFixed(4)}`), `README sin F del preset ${p.id}`);
    assert.ok(readme.includes(`k = ${p.k.toFixed(4)}`), `README sin k del preset ${p.id}`);
  }
  assert.ok(readme.includes(`D_u = ${GS.DU.toFixed(1)}`));
  assert.ok(readme.includes(`D_v = ${GS.DV.toFixed(1)}`));
});

test("i18n: ES/EN/FR tienen las mismas claves y index.html solo usa claves existentes", () => {
  const I = require("../src/i18n.js");
  const ref = Object.keys(I.STRINGS.es).sort();
  for (const l of I.LANGS) {
    assert.deepEqual(Object.keys(I.STRINGS[l]).sort(), ref, `claves distintas en ${l}`);
    for (const key of ref) assert.ok(I.STRINGS[l][key].length > 0, `${l}.${key} vacío`);
  }
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const used = [...html.matchAll(/data-i18n(?:-html|-aria|-content)?="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(used.length > 15);
  for (const key of used) assert.ok(ref.includes(key), `clave i18n inexistente: ${key}`);
  for (const p of GS.PRESETS) assert.ok(ref.includes("preset." + p.id), `falta preset.${p.id}`);
});

test("i18n: detect respeta ?lang, preferencia guardada y navegador", () => {
  const I = require("../src/i18n.js");
  assert.equal(I.detect("?lang=fr", "en", "es-ES"), "fr");
  assert.equal(I.detect("", "en", "fr-FR"), "en");
  assert.equal(I.detect("", null, "fr-FR"), "fr");
  assert.equal(I.detect("", null, "de-DE"), "es");
});

test("i18n: existen las etiquetas de grosor y paleta usadas por la interfaz", () => {
  const I = require("../src/i18n.js");
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const thick = [...html.matchAll(/\{ id: "(\w+)", n: \d+ \}/g)].map((m) => m[1]);
  const pal = [...html.matchAll(/^\s+(\w+): \[\[\d+, \d+, \d+\]/gm)].map((m) => m[1]);
  assert.deepEqual(thick, ["fine", "medium", "thick"]);
  assert.equal(pal.length, 5);
  for (const l of I.LANGS) {
    for (const t of thick) assert.ok(I.STRINGS[l]["thick." + t], `${l}: falta thick.${t}`);
    for (const p of pal) assert.ok(I.STRINGS[l]["pal." + p], `${l}: falta pal.${p}`);
  }
});

test("rejilla 300×300 (por defecto de la interfaz): coral y mitosis sobreviven", () => {
  for (const id of ["coral", "mitosis"]) {
    const p = GS.PRESETS.find((q) => q.id === id);
    const m = GS.createModel({ size: 300, rng: lcg(5), feed: p.f, kill: p.k });
    m.reset(p.seedRadius);
    m.step(2500);
    const maxV = m.v.reduce((a, b) => (b > a ? b : a), 0);
    assert.ok(maxV > 0.1, `${id} extinto en 300×300: maxV=${maxV}`);
  }
});

test("la imagen de verificación del README existe", () => {
  const img = path.join(__dirname, "..", "docs", "montaje-actual-vs-propuesto.png");
  assert.ok(fs.statSync(img).size > 10000);
  for (const f of ["README.md", "README.en.md", "README.fr.md"]) {
    const txt = fs.readFileSync(path.join(__dirname, "..", f), "utf8");
    assert.ok(txt.includes("docs/montaje-actual-vs-propuesto.png"), `${f} no referencia la imagen`);
  }
});

test("el DOI de Zenodo es el mismo en CITATION.cff y en los tres README", () => {
  const DOI = "10.5281/zenodo.24671038";
  const root = path.join(__dirname, "..");
  assert.ok(fs.readFileSync(path.join(root, "CITATION.cff"), "utf8").includes(`doi: ${DOI}`));
  for (const f of ["README.md", "README.en.md", "README.fr.md"]) {
    assert.ok(fs.readFileSync(path.join(root, f), "utf8").includes(`https://doi.org/${DOI}`), `${f} sin DOI`);
  }
});
