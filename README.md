# morfogenesis-lab

[Español](README.md) · [English](README.en.md) · [Français](README.fr.md)

> «Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»

[🌐 Ver en vivo en GitHub Pages](https://amurlaniakea.github.io/morfogenesis-lab/)

Laboratorio interactivo de **morfogénesis y sistemas fuera del equilibrio** basado en un solucionador numérico por diferencias finitas en 2D del modelo de reacción-difusión de **Gray-Scott**, construido con **0 dependencias externas** (HTML5, CSS3 nativo y JavaScript plano).

## Arquitectura y modelo matemático

El sistema evoluciona dos concentraciones adimensionales $U(x,y,t)$ y $V(x,y,t)$ sobre un espacio bidimensional cerrado con topología de **toroide** (condiciones de contorno periódicas en ambos ejes):

$$\frac{\partial u}{\partial t} = D_u \nabla^2 u - u v^2 + F(1 - u)$$

$$\frac{\partial v}{\partial t} = D_v \nabla^2 v + u v^2 - (F + k) v$$

- **Operador Laplaciano ($\nabla^2$):** convolución discreta con un **kernel de 9 puntos** (centro $-1.0$, vecinos ortogonales $+0.2$, diagonales $+0.05$) e integración explícita de Euler ($\Delta t = 1.0$). Es el kernel de [Karl Sims](https://karlsims.com/rd.html) y equivale a $0.3\,\nabla^2$ (Laplaciano isótropo de 9 puntos), así que la difusión efectiva por paso es $0.3\,D$.
- **Difusión:** D_u = 1.0 y D_v = 0.5 (valores de Karl Sims para este kernel).
- **Estructura del código:** el motor numérico vive en [`src/gray-scott.js`](src/gray-scott.js) (sin DOM, usable desde Node y desde el navegador), los textos en español, inglés y francés en [`src/i18n.js`](src/i18n.js) y la interfaz en [`index.html`](index.html).
- **Rendimiento en CPU sin dependencias:** rejilla de **200 × 200** celdas en `Float32Array` (intercambio de buffers sin reasignaciones), mostrada a **450 × 450** píxeles con `image-rendering: pixelated`, con **10 subpasos** por ciclo de `requestAnimationFrame`.

## Interfaz y controles

- **Controles de precisión (4 decimales):** tasa de alimentación $F$ de `0.0100` a `0.0900` y tasa de eliminación $k$ de `0.0450` a `0.0700`.
- **Preajustes** (cada uno con su propio radio de semilla):

| Preajuste | Parámetros | Morfología observada |
|---|---|---|
| Coral/Laberinto | F = 0.0545, k = 0.0620 | Laberinto/coral ramificado («coral growth» de Karl Sims) |
| Mitosis/Puntos | F = 0.0367, k = 0.0649 | Puntos que se dividen y forman red hexagonal («mitosis» de Karl Sims) |
| Agujeros | F = 0.0260, k = 0.0530 | Red de huecos sobre fondo de V |
| Laberinto fino | F = 0.0290, k = 0.0570 | Franjas tipo laberinto |

  Los nombres describen la morfología observada en simulación; son analogías ilustrativas, no una clasificación formal.
- **Perturbar / Resetear:** restablece $U = 1.0$, $V = 0.0$ e inyecta una semilla central aleatoria de $V$.
- **Siembra interactiva:** clic y arrastre sobre el lienzo para inyectar $V$ en tiempo real.
- **Idioma:** selector ES / EN / FR (por defecto el del navegador; también `?lang=fr`).
- **Pausar / Reanudar:** arranca en pausa si el sistema pide `prefers-reduced-motion`.

## Honestidad epistemológica y límites de hardware

1. **Ecuaciones discretas:** esquema explícito de diferencias finitas sobre la rejilla toroidal de 200 × 200.
2. **Idealización determinista:** sin ruido estocástico (salvo la semilla inicial o la intervención del usuario), ni bioquímica real, advección ni termodinámica microscópica.
3. **Regímenes marginales:** la mitosis (F = 0.0367, k = 0.0649) está en el borde de la extinción de V; con semillas grandes (radio ≥ 8) se apaga. Por eso cada preajuste lleva su radio de semilla y hay un test de regresión.
4. **Acotación numérica:** los campos se acotan a [0, 1] por estabilidad numérica, no por una ley física.
5. **Hilo único:** todo se calcula de forma síncrona en el hilo principal; cargas altas o límites térmicos pueden bajar los FPS.

## Desarrollo y pruebas

```bash
python3 -m http.server 8000     # abrir http://localhost:8000
node --test tests/*.test.js              # tests del motor (Node >= 20, sin dependencias)
```

## Cómo citar

`CITATION.cff` permite usar «Cite this repository» en GitHub. Cuando exista un DOI de Zenodo se añadirá aquí.

## Licencia

Este proyecto se distribuye bajo la licencia **GNU Affero General Public License v3.0 o posterior** (`AGPL-3.0-or-later`). Consulta el archivo [LICENSE](LICENSE).

© 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>

**MagoPredator** SPAIN
