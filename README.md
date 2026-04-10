# Gaudí – web app del puzle deslizante

Proyecto web estático preparado para publicarse en GitHub Pages.

## Contenido
- `index.html`: estructura principal de la app.
- `styles.css`: diseño visual responsive con estética inspirada en Gaudí y el trencadís.
- `app.js`: lógica del menú, niveles, puzle deslizante, tiempo y movimientos.
- `manifest.webmanifest` + `service-worker.js`: base PWA para que se sienta más como app y tenga soporte offline básico.
- `assets/`: imágenes de los 5 niveles.

## Niveles
1. Diseños estructurales — 4x4
2. Modelo de plomadas — 5x5
3. Palacio episcopal — 5x5
4. Naturaleza orgánica — 6x6
5. Trencadís — 7x7

## Cómo subirlo a GitHub
### Opción web (sin terminal)
1. Entra en tu repositorio `gaudi-puzzle`.
2. Pulsa **Add file** → **Upload files**.
3. Arrastra todo el contenido de esta carpeta (no la carpeta contenedora, sino los archivos y la carpeta `assets`).
4. Haz commit.

### Opción con Git
```bash
git clone https://github.com/AirCalvete/gaudi-puzzle.git
cd gaudi-puzzle
# copia aquí dentro todos los archivos del proyecto
git add .
git commit -m "Añade web app Gaudí"
git push origin main
```

## Activar GitHub Pages
1. En GitHub, entra en **Settings** del repositorio.
2. Ve a **Pages**.
3. En **Build and deployment** selecciona:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main`
   - **Folder**: `/ (root)`
4. Guarda.

La URL final será:

`https://aircalvete.github.io/gaudi-puzzle/`

GitHub indica que GitHub Pages publica sitios desde un repositorio o rama y los sirve como web estática. ([GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages))

## QR
Cuando la URL esté publicada, puedes generar un QR con cualquier generador fiable pegando esa dirección.

## Nota sobre offline
La web incluye service worker y manifest. Tras una primera carga correcta, el navegador podrá cachear el contenido principal para que la experiencia se parezca más a una app.
