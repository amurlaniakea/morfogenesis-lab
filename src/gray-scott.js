// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
//
// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Copyright (C) 2026 Pedro Sordo Martínez
//
// Motor numérico de Gray-Scott 2D (0 dependencias, sin DOM).
// Se usa tanto en el navegador (window.GrayScott) como en Node (require).

(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.GrayScott = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Difusión de Karl Sims (https://karlsims.com/rd.html): D_u = 1.0, D_v = 0.5,
  // Δt = 1.0 con el kernel 3×3 (-1, 0.2, 0.05). Ese kernel equivale a 0.3·∇²
  // (Laplaciano isótropo de 9 puntos), así que la difusión efectiva es 0.3·D.
  const DU = 1.0;
  const DV = 0.5;
  const DT = 1.0;
  const W_CENTER = -1.0;
  const W_ORTHO = 0.2;
  const W_DIAG = 0.05;

  // Radio de semilla por preajuste (celdas). Verificado: el régimen de mitosis
  // se extingue con semillas grandes (r >= 8) y el de coral con r <= 3.
  const PRESETS = Object.freeze([
    { id: "coral", f: 0.0545, k: 0.062, seedRadius: 6 },
    { id: "mitosis", f: 0.0367, k: 0.0649, seedRadius: 6 },
    { id: "agujeros", f: 0.026, k: 0.053, seedRadius: 6 },
    { id: "laberinto", f: 0.029, k: 0.057, seedRadius: 6 },
  ]);

  function createModel(options) {
    const opts = options || {};
    const N = opts.size || 200;
    const C = N * N;
    const rng = opts.rng || Math.random;
    const du = opts.du === undefined ? DU : opts.du;
    const dv = opts.dv === undefined ? DV : opts.dv;

    const model = {
      size: N,
      feed: opts.feed === undefined ? PRESETS[0].f : opts.feed,
      kill: opts.kill === undefined ? PRESETS[0].k : opts.kill,
      steps: 0,
      u: new Float32Array(C),
      v: new Float32Array(C),
      _nu: new Float32Array(C),
      _nv: new Float32Array(C),
    };

    model.clear = function () {
      model.u.fill(1.0);
      model.v.fill(0.0);
      model._nu.fill(1.0);
      model._nv.fill(0.0);
      model.steps = 0;
    };

    // Siembra circular con ruido (u≈0.5, v≈0.25) en (cx, cy), con envoltura toroidal.
    model.seedDisc = function (cx, cy, radius) {
      const rSq = radius * radius;
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          if (dx * dx + dy * dy <= rSq) {
            const x = (((cx + dx) % N) + N) % N;
            const y = (((cy + dy) % N) + N) % N;
            const idx = y * N + x;
            const q = rng();
            model.u[idx] = 0.5 + (q - 0.5) * 0.08;
            model.v[idx] = 0.25 + (0.5 - q) * 0.08;
          }
        }
      }
    };

    // Reinicio + semilla central con pequeña deriva aleatoria.
    model.reset = function (radius) {
      model.clear();
      const jx = Math.floor((rng() - 0.5) * 24);
      const jy = Math.floor((rng() - 0.5) * 24);
      model.seedDisc(Math.floor(N / 2) + jx, Math.floor(N / 2) + jy, radius);
    };

    // Pincel interactivo: añade V sin borrar lo existente.
    model.stamp = function (cx, cy, radius) {
      const rSq = radius * radius;
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          if (dx * dx + dy * dy <= rSq) {
            const x = (((cx + dx) % N) + N) % N;
            const y = (((cy + dy) % N) + N) % N;
            const idx = y * N + x;
            model.u[idx] = Math.min(model.u[idx], 0.5);
            model.v[idx] = Math.max(model.v[idx], 0.25 + rng() * 0.12);
          }
        }
      }
    };

    model.step = function (count) {
      const n = count === undefined ? 1 : count;
      const f = model.feed;
      const k = model.kill;
      for (let s = 0; s < n; s++) {
        const u = model.u;
        const v = model.v;
        const nu = model._nu;
        const nv = model._nv;
        for (let y = 0; y < N; y++) {
          const row = y * N;
          const rowUp = ((y - 1 + N) % N) * N;
          const rowDown = ((y + 1) % N) * N;
          for (let x = 0; x < N; x++) {
            const xl = (x - 1 + N) % N;
            const xr = (x + 1) % N;
            const idx = row + x;
            const a = u[idx];
            const b = v[idx];
            const lapU =
              W_CENTER * a +
              W_ORTHO * (u[row + xl] + u[row + xr] + u[rowUp + x] + u[rowDown + x]) +
              W_DIAG * (u[rowUp + xl] + u[rowUp + xr] + u[rowDown + xl] + u[rowDown + xr]);
            const lapV =
              W_CENTER * b +
              W_ORTHO * (v[row + xl] + v[row + xr] + v[rowUp + x] + v[rowDown + x]) +
              W_DIAG * (v[rowUp + xl] + v[rowUp + xr] + v[rowDown + xl] + v[rowDown + xr]);
            const uvv = a * b * b;
            let uVal = a + (du * lapU - uvv + f * (1.0 - a)) * DT;
            let vVal = b + (dv * lapV + uvv - (f + k) * b) * DT;
            // Acotación numérica (no física) en [0, 1].
            nu[idx] = uVal < 0 ? 0 : uVal > 1 ? 1 : uVal;
            nv[idx] = vVal < 0 ? 0 : vVal > 1 ? 1 : vVal;
          }
        }
        model.u = nu;
        model._nu = u;
        model.v = nv;
        model._nv = v;
        model.steps += 1;
      }
    };

    model.meanV = function () {
      let sum = 0;
      for (let i = 0; i < C; i++) sum += model.v[i];
      return sum / C;
    };

    model.clear();
    return model;
  }

  return { DU, DV, DT, PRESETS, createModel };
});
