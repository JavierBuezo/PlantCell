# PlantCell · Laboratorio de bioenergética vegetal

**Autor / Author:** Javier Buezo Bravo  
**Versión / Version:** 1.0-beta.1 · 28/12/2026

**[Jugar / Play (GitHub Pages)](https://javierbuezo.github.io/PlantCell/)**

Una aventura interactiva de fisiología vegetal para estudiantes universitarios de primer curso. Explora una célula vegetal, abre la mitocondria o el cloroplasto, suministra sustratos y observa la maquinaria molecular en funcionamiento. Completa cuatro misiones o experimenta en modo libre. No requiere cuentas.

An interactive plant bioenergetics lab. Explore a plant cell, open a mitochondrion or chloroplast, supply reactants and watch the molecular machinery work. Four missions, free play, bilingual interface, click/drag inputs, light control, pause, replay, and original procedural sound effects. No login, third-party libraries or analytics.

## Ejecución / Running

GitHub Pages (preferred independent deployment): Settings → Pages → Deploy from a branch → `main` / `(root)`.

**Publicación actual / Current deployment:** the running site is served from the `/PlantCell/` directory of the existing `JavierBuezo/JavierBuezo.github.io` Pages repository. The canonical source is this repository. When changing source files, sync the deployed copy (only `index.html`, `style.css`, `engine.js`, `game.js`, `art.js`, `sound.js`, `i18n.js` and license files). Once standalone project Pages is enabled, it can replace that mirror at the same URL. No homepage or unrelated files were changed.

También se puede abrir `index.html` directamente en un navegador moderno o servirlo localmente:

```sh
python -m http.server 8000
```

Pruebas del modelo / Model tests (Node 18+):

```sh
node --test tests/engine.test.js
```

## Archivos / Files

- `engine.js`: estado, recetas, etapas, balances, misiones / model, recipes, phases, balances and missions.
- `game.js`: interfaz y eventos de entrada / UI and input events.
- `art.js`: atlas y animaciones dibujadas por código / original Canvas artwork and animations.
- `sound.js`: efectos de sonido breves con Web Audio / original procedural sound effects.
- `i18n.js`: texto ES/EN / translations.
- `style.css`, `index.html`: interfaz / UI.
- [Guía docente / Teaching guide](docs/GUIDE.md)
- [Pruebas beta / Beta protocol](docs/BETA_TESTING.md)

## Modelo didáctico / Model

El juego ilustra rutas metabólicas y la compartimentación. No pretende simular cinética, regulación ni estequiometría completa de protones. Ver guía para balances y supuestos. La reserva celular es un recurso de juego, no un modelo cuantitativo de difusión. Se conservan el idioma y el sonido en el navegador; el resto de la sesión es temporal.

## Autoría / Licensing

Javier Buezo Bravo, con asistencia de IA en diseño, código y recursos. No implica aval institucional. Código MIT; material didáctico, diseños originales y documentación docente CC BY 4.0. Consulte [LICENSE](LICENSE) y [LICENSE-CC-BY.md](LICENSE-CC-BY.md).
