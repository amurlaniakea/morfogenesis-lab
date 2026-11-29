# morfogenesis-lab

[Español](README.md) · [English](README.en.md) · [Français](README.fr.md)

> «Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»

[🌐 Live demo on GitHub Pages](https://amurlaniakea.github.io/morfogenesis-lab/)

Interactive **morphogenesis lab** built on a 2D finite-difference solver of the **Gray-Scott** reaction-diffusion model, with **zero external dependencies** (HTML5, native CSS and plain JavaScript), on a 200 × 200 torus.

## Model

$$\partial_t u = D_u \nabla^2 u - u v^2 + F(1 - u), \qquad \partial_t v = D_v \nabla^2 v + u v^2 - (F + k) v$$

- 9-point kernel (centre −1.0, orthogonal +0.2, diagonal +0.05) by [Karl Sims](https://karlsims.com/rd.html), equal to 0.3·∇²; explicit Euler with Δt = 1.0; D_u = 1.0, D_v = 0.5.
- Engine in [`src/gray-scott.js`](src/gray-scott.js) (no DOM, works in Node and browsers), UI strings in [`src/i18n.js`](src/i18n.js), interface in [`index.html`](index.html).
- Four presets (coral/maze, mitosis/spots, holes, fine maze), live seeding by dragging, pause, ES/EN/FR language switch (`?lang=en`).

## Honest limits

Deterministic idealisation: no stochastic noise, real biochemistry, advection or thermal fluctuations. Preset names describe observed morphology. Mitosis (F = 0.0367, k = 0.0649) is marginal and dies out with large seeds, so each preset has its own seed radius (regression-tested). Fields are clamped to [0, 1] for numerical stability. Everything runs synchronously on the main thread.

## Development

```bash
python3 -m http.server 8000     # open http://localhost:8000
node --test tests/*.test.js     # engine tests (Node >= 20, no dependencies)
```

## License

GNU Affero General Public License v3.0 or later (`AGPL-3.0-or-later`), see [LICENSE](LICENSE).

© 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>

**MagoPredator** SPAIN
