# morfogenesis-lab

[Español](README.md) · [English](README.en.md) · [Français](README.fr.md)

> «Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»

[🌐 Démo en ligne sur GitHub Pages](https://amurlaniakea.github.io/morfogenesis-lab/)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24671038.svg)](https://doi.org/10.5281/zenodo.24671038)

**Laboratoire interactif de morphogenèse** fondé sur un solveur 2D aux différences finies du modèle de réaction-diffusion de **Gray-Scott**, **sans aucune dépendance externe** (HTML5, CSS natif et JavaScript pur), sur un tore (300 × 300 cellules par défaut ; 200 / 400 au choix).

## Modèle

$$\partial_t u = D_u \nabla^2 u - u v^2 + F(1 - u), \qquad \partial_t v = D_v \nabla^2 v + u v^2 - (F + k) v$$

- Noyau à 9 points (centre −1.0, orthogonaux +0.2, diagonaux +0.05) de [Karl Sims](https://karlsims.com/rd.html), égal à 0.3·∇² ; Euler explicite avec Δt = 1.0 ; D_u = 1.0, D_v = 0.5.
- Moteur dans [`src/gray-scott.js`](src/gray-scott.js) (sans DOM, utilisable avec Node et les navigateurs), textes de l'interface dans [`src/i18n.js`](src/i18n.js), interface dans [`index.html`](index.html).
- Quatre préréglages (corail/labyrinthe, mitose/points, trous, labyrinthe fin), semis en direct par glisser-déposer, pause, sélecteur de langue ES/EN/FR (`?lang=fr`), épaisseur des traits (fin / moyen / épais = 400 / 300 / 200 cellules de côté) et cinq palettes de couleurs.

## Vérification par rapport à la configuration de départ

![Rangée du haut : configuration d'origine ; rangée du bas : celle de ce dépôt](docs/montaje-actual-vs-propuesto.png)

Même moteur, 15 000 pas, graine aléatoire 42, grille 200 × 200. Sur l'image, **ACTUAL** (rangée du haut) est la configuration dont est parti ce projet (D_u = 0.2097, D_v = 0.1050, rayon de graine 11) et **PROPUESTO** (rangée du bas) celle de ce dépôt (D_u = 1.0, D_v = 0.5, rayon de graine 6). Colonnes : Corail/Labyrinthe, Mitose/Points, Trous, Labyrinthe fin. La diffusion d'origine donne des motifs à l'échelle du pixel avec des artefacts de grille, et la mitose (F = 0.0367, k = 0.0649) s'éteignait, laissant un canevas vide (rangée du haut, deuxième colonne). La grille par défaut est désormais 300 × 300, qui montre les mêmes régimes avec des traits plus fins.

## Limites assumées

Idéalisation déterministe : ni bruit stochastique, ni biochimie réelle, ni advection, ni fluctuations thermiques. Les noms des préréglages décrivent la morphologie observée. La mitose (F = 0.0367, k = 0.0649) est marginale et s'éteint avec de grandes graines ; chaque préréglage a donc son propre rayon de graine (testé en régression). Les champs sont bornés à [0, 1] pour la stabilité numérique. Tout s'exécute de façon synchrone sur le thread principal.

## Développement

```bash
python3 -m http.server 8000     # ouvrir http://localhost:8000
node --test tests/*.test.js     # tests du moteur (Node >= 20, sans dépendances)
```

## Citer

La version v0.2.0 est archivée sur Zenodo : [10.5281/zenodo.24671038](https://doi.org/10.5281/zenodo.24671038). `CITATION.cff` active «Cite this repository» sur GitHub ; une entrée BibTeX figure dans [README.md](README.md#cómo-citar).

## Licence

GNU Affero General Public License v3.0 ou ultérieure (`AGPL-3.0-or-later`), voir [LICENSE](LICENSE).

© 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>

**MagoPredator** SPAIN
