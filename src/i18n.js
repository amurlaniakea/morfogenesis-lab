// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
//
// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Copyright (C) 2026 Pedro Sordo Martínez
//
// Textos de la interfaz en español, inglés y francés (0 dependencias).
// Los valores son constantes de este archivo (no entrada de usuario), por eso
// index.html puede insertarlos con innerHTML en las claves marcadas data-i18n-html.

(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.MorfoI18n = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const LANGS = ["es", "en", "fr"];

  const STRINGS = {
    es: {
      pageTitle: "morfogenesis-lab — Modelo de Gray-Scott 2D",
      metaDesc: "Laboratorio interactivo de morfogénesis: reacción-difusión de Gray-Scott en 2D, sin dependencias, sobre un toroide de 200×200.",
      tag: "0-DEPS · TOROIDE 200×200 · LAPLACIANO 9 PUNTOS",
      langLabel: "Idioma",
      canvasSection: "Simulación bidimensional en espacio toroidal",
      canvasAria: "Campo de concentración V del modelo de Gray-Scott; arrastra para sembrar compuesto V",
      dragHint: "Arrastra para inyectar compuesto <strong>V</strong> (semilla viva)",
      fps: "FPS",
      step: "Paso",
      paused: "pausa",
      pause: "Pausar",
      resume: "Reanudar",
      controlsSection: "Parámetros y preajustes del modelo",
      paramsHeading: "Parámetros Cinéticos",
      feedLabel: "Tasa de Alimentación (F)",
      killLabel: "Tasa de Eliminación (k)",
      presetsHeading: "Preajustes de Turing (Presets)",
      "preset.coral": "Coral/Laberinto",
      "preset.mitosis": "Mitosis/Puntos",
      "preset.agujeros": "Agujeros",
      "preset.laberinto": "Laberinto fino",
      resetBtn: "Perturbar / Resetear (U=1.0, V=0.0 + Semilla Aleatoria V)",
      docSummary: "[+] Documentación Técnica, Honestidad Epistemológica y Límites de Hardware",
      doc1Title: "1. Ecuaciones de diferencias finitas y operador de 9 puntos",
      doc1a: "El modelo de reacción-difusión de Gray-Scott acopla dos campos escalares adimensionales <em>u(x,y,t)</em> y <em>v(x,y,t)</em> sobre una rejilla discreta de 200 × 200 celdas con paso temporal <em>Δt = 1.0</em> e integración explícita de Euler:",
      doc1b: "Los coeficientes de difusión son <em>Du = 1.0</em> y <em>Dv = 0.5</em>, los de Karl Sims para este mismo kernel (que equivale a 0.3·∇², de modo que la difusión efectiva es 0.3·D). Las condiciones son periódicas (toroide) mediante aritmética modular. En cada fotograma se ejecutan 10 subpasos antes de renderizar a <code>ImageData</code>.",
      doc2Title: "2. Alcance y honestidad epistemológica",
      doc2: "Este simulador es una <strong>idealización matemática determinista</strong> en espacio y tiempo discretos. No incluye ruido estocástico macroscópico (salvo la semilla inicial aleatoria o la perturbación manual), ni bioquímica celular real, transporte advectivo, geometría tridimensional ni fluctuaciones térmicas. Los nombres de los preajustes describen la morfología observada y son analogías ilustrativas. Algunos regímenes son marginales: la mitosis (F=0.0367, k=0.0649) se extingue con semillas grandes, por eso cada preajuste usa su propio radio de semilla. Los valores se acotan a [0, 1] por estabilidad numérica, no por una ley física.",
      doc3Title: "3. Límites físicos y de hardware en JavaScript plano",
      doc3: "La integración corre de forma <strong>síncrona en un único hilo</strong> (hilo principal del navegador) con <code>Float32Array</code>, sin WebGL ni Web Workers. Cada fotograma hace 10 × 200 × 200 = 400 000 evaluaciones del stencil de 9 puntos más la reacción cúbica. Si el equipo sufre estrangulamiento térmico, ahorro de energía o carga en otras pestañas, el tiempo por fotograma puede superar los 16.67 ms (60 Hz) y bajar los FPS. Aumentar la resolución o los subpasos bloqueará la interfaz.",
      source: "código fuente",
      errPrefix: "Error en simulación: ",
      errLoad: "no se pudo cargar src/gray-scott.js",
    },
    en: {
      pageTitle: "morfogenesis-lab — 2D Gray-Scott model",
      metaDesc: "Interactive morphogenesis lab: 2D Gray-Scott reaction-diffusion, dependency-free, on a 200×200 torus.",
      tag: "0-DEPS · 200×200 TORUS · 9-POINT LAPLACIAN",
      langLabel: "Language",
      canvasSection: "Two-dimensional simulation on a toroidal space",
      canvasAria: "Concentration field V of the Gray-Scott model; drag to seed compound V",
      dragHint: "Drag to inject compound <strong>V</strong> (live seed)",
      fps: "FPS",
      step: "Step",
      paused: "paused",
      pause: "Pause",
      resume: "Resume",
      controlsSection: "Model parameters and presets",
      paramsHeading: "Kinetic Parameters",
      feedLabel: "Feed rate (F)",
      killLabel: "Kill rate (k)",
      presetsHeading: "Turing Presets",
      "preset.coral": "Coral/Maze",
      "preset.mitosis": "Mitosis/Spots",
      "preset.agujeros": "Holes",
      "preset.laberinto": "Fine maze",
      resetBtn: "Perturb / Reset (U=1.0, V=0.0 + random V seed)",
      docSummary: "[+] Technical Documentation, Epistemic Honesty and Hardware Limits",
      doc1Title: "1. Finite-difference equations and the 9-point operator",
      doc1a: "The Gray-Scott reaction-diffusion model couples two dimensionless scalar fields <em>u(x,y,t)</em> and <em>v(x,y,t)</em> on a discrete 200 × 200 grid with time step <em>Δt = 1.0</em> and explicit Euler integration:",
      doc1b: "The diffusion coefficients are <em>Du = 1.0</em> and <em>Dv = 0.5</em>, Karl Sims's values for this same kernel (which equals 0.3·∇², so the effective diffusion is 0.3·D). Boundaries are periodic (torus) via modular arithmetic. Each frame runs 10 substeps before rendering to <code>ImageData</code>.",
      doc2Title: "2. Scope and epistemic honesty",
      doc2: "This simulator is a <strong>deterministic mathematical idealization</strong> in discrete space and time. It includes no macroscopic stochastic noise (apart from the random initial seed or manual perturbation), nor real cellular biochemistry, advective transport, three-dimensional geometry or thermal fluctuations. Preset names describe the observed morphology and are illustrative analogies. Some regimes are marginal: mitosis (F=0.0367, k=0.0649) dies out with large seeds, which is why each preset uses its own seed radius. Values are clamped to [0, 1] for numerical stability, not because of a physical law.",
      doc3Title: "3. Physical and hardware limits in plain JavaScript",
      doc3: "Integration runs <strong>synchronously on a single thread</strong> (the browser main thread) with <code>Float32Array</code>, with no WebGL or Web Workers. Each frame performs 10 × 200 × 200 = 400,000 evaluations of the 9-point stencil plus the cubic reaction. If the host throttles thermally, saves power or is loaded by other tabs, frame time can exceed the 16.67 ms (60 Hz) budget and lower the FPS. Raising the resolution or substeps will block the interface.",
      source: "source code",
      errPrefix: "Simulation error: ",
      errLoad: "could not load src/gray-scott.js",
    },
    fr: {
      pageTitle: "morfogenesis-lab — Modèle de Gray-Scott 2D",
      metaDesc: "Laboratoire interactif de morphogenèse : réaction-diffusion de Gray-Scott en 2D, sans dépendances, sur un tore de 200×200.",
      tag: "0-DÉPS · TORE 200×200 · LAPLACIEN À 9 POINTS",
      langLabel: "Langue",
      canvasSection: "Simulation bidimensionnelle sur un espace torique",
      canvasAria: "Champ de concentration V du modèle de Gray-Scott ; faites glisser pour semer le composé V",
      dragHint: "Faites glisser pour injecter le composé <strong>V</strong> (graine vivante)",
      fps: "FPS",
      step: "Pas",
      paused: "pause",
      pause: "Pause",
      resume: "Reprendre",
      controlsSection: "Paramètres et préréglages du modèle",
      paramsHeading: "Paramètres cinétiques",
      feedLabel: "Taux d'alimentation (F)",
      killLabel: "Taux d'élimination (k)",
      presetsHeading: "Préréglages de Turing",
      "preset.coral": "Corail/Labyrinthe",
      "preset.mitosis": "Mitose/Points",
      "preset.agujeros": "Trous",
      "preset.laberinto": "Labyrinthe fin",
      resetBtn: "Perturber / Réinitialiser (U=1.0, V=0.0 + graine aléatoire de V)",
      docSummary: "[+] Documentation technique, honnêteté épistémologique et limites matérielles",
      doc1Title: "1. Équations aux différences finies et opérateur à 9 points",
      doc1a: "Le modèle de réaction-diffusion de Gray-Scott couple deux champs scalaires sans dimension <em>u(x,y,t)</em> et <em>v(x,y,t)</em> sur une grille discrète de 200 × 200 cellules, avec un pas de temps <em>Δt = 1.0</em> et une intégration d'Euler explicite :",
      doc1b: "Les coefficients de diffusion sont <em>Du = 1.0</em> et <em>Dv = 0.5</em>, ceux de Karl Sims pour ce même noyau (qui équivaut à 0.3·∇², donc la diffusion effective est 0.3·D). Les conditions sont périodiques (tore) par arithmétique modulaire. Chaque image exécute 10 sous-pas avant le rendu vers <code>ImageData</code>.",
      doc2Title: "2. Portée et honnêteté épistémologique",
      doc2: "Ce simulateur est une <strong>idéalisation mathématique déterministe</strong> en espace et temps discrets. Il n'inclut ni bruit stochastique macroscopique (hormis la graine initiale aléatoire ou la perturbation manuelle), ni biochimie cellulaire réelle, transport advectif, géométrie tridimensionnelle ou fluctuations thermiques. Les noms des préréglages décrivent la morphologie observée et sont des analogies illustratives. Certains régimes sont marginaux : la mitose (F=0.0367, k=0.0649) s'éteint avec de grandes graines, c'est pourquoi chaque préréglage a son propre rayon de graine. Les valeurs sont bornées à [0, 1] pour la stabilité numérique, non par une loi physique.",
      doc3Title: "3. Limites physiques et matérielles en JavaScript pur",
      doc3: "L'intégration s'exécute de façon <strong>synchrone sur un seul thread</strong> (le thread principal du navigateur) avec <code>Float32Array</code>, sans WebGL ni Web Workers. Chaque image effectue 10 × 200 × 200 = 400 000 évaluations du stencil à 9 points plus la réaction cubique. Si la machine bride thermiquement, économise l'énergie ou est chargée par d'autres onglets, le temps par image peut dépasser le budget de 16,67 ms (60 Hz) et faire baisser les FPS. Augmenter la résolution ou les sous-pas bloquera l'interface.",
      source: "code source",
      errPrefix: "Erreur de simulation : ",
      errLoad: "impossible de charger src/gray-scott.js",
    },
  };

  // Idioma inicial: ?lang=xx > preferencia guardada > idioma del navegador > es
  function detect(search, stored, navLang) {
    const m = /[?&]lang=(es|en|fr)\b/.exec(search || "");
    if (m) return m[1];
    if (stored && LANGS.indexOf(stored) !== -1) return stored;
    const nav = String(navLang || "").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) !== -1 ? nav : "es";
  }

  return { LANGS, STRINGS, detect };
});
