# HUMANA — Sitio web estático (Astro)

Sitio web institucional de **HUMANA**, una organización de desarrollo humano y
transformación educativa. Construido con **[Astro](https://astro.build)** (sin
frameworks de UI extra) y JavaScript vanilla para la interactividad (carrusel del
hero, cuenta regresiva en vivo, reveal al hacer scroll y menú móvil). Listo para
publicarse en **GitHub Pages**.

---

## 🗂️ Estructura del proyecto

```
.
├── astro.config.mjs            # site + base de GitHub Pages
├── package.json
├── .github/workflows/deploy.yml  # despliegue automático a GitHub Pages
├── public/
│   ├── favicon.svg
│   └── images/                 # lago.jpg, eolica.jpg, solar.jpg, ciudad.jpg, ods.png (placeholders)
└── src/
    ├── layouts/
    │   └── Base.astro          # <html>, <head>, sistema de diseño, Header + Footer + <slot/>
    ├── components/
    │   ├── Header.astro        # barra superior + menú de navegación (desktop y móvil)
    │   ├── Footer.astro
    │   ├── Hero.astro          # carrusel + tarjeta de eslogan
    │   ├── Pilares.astro       # pestañas interactivas: Sostenibilidad/Innovación/Impacto/Educación
    │   ├── CountdownODS.astro  # cuenta regresiva + rueda ODS interactiva (Agenda 2030)
    │   ├── ODS.astro           # rueda (torta) interactiva de los 17 ODS: hover = significado, clic = ficha 3D con foto
    │   ├── ODSGrid.astro       # galería de 17 tarjetas ODS (foto + badge oficial + hover zoom/overlay)
    │   └── Esferas.astro       # diagrama radial + grid de tarjetas
    └── pages/
        ├── index.astro         # Hero + Pilares + CountdownODS + ODSGrid
        └── lo-que-hacemos.astro# Intro + Esferas
```

> **Placeholders:** las imágenes de `public/images/` son degradados generados como
> marcadores de posición. Reemplázalas por fotos reales **manteniendo los mismos
> nombres de archivo** (`lago.jpg`, `eolica.jpg`, `solar.jpg`, `ciudad.jpg`,
> `ods.png`) y todo seguirá funcionando.

---

## 🧑‍💻 Desarrollo local

Requisitos: **Node.js 18+** (recomendado 20) y npm.

```bash
npm install      # instala las dependencias
npm run dev      # servidor de desarrollo en http://localhost:4321
```

> ℹ️ Durante el desarrollo local, el sitio se sirve bajo la ruta `base` que hayas
> configurado (p. ej. `http://localhost:4321/NOMBRE-DEL-REPO/`). Astro te lo indica
> en la consola al arrancar.

Otros comandos:

```bash
npm run build    # compila el sitio estático en ./dist
npm run preview  # sirve localmente lo que se generó en ./dist
```

---

## 🚀 Publicar en GitHub Pages

### 1. Configura `astro.config.mjs`

Abre [`astro.config.mjs`](astro.config.mjs) y reemplaza los dos marcadores:

```js
site: 'https://USUARIO.github.io',   // 👈 tu usuario u organización
base: '/NOMBRE-DEL-REPO',            // 👈 el nombre EXACTO del repositorio
```

Ejemplo: si tu usuario es `anais` y el repo se llama `humana`:

```js
site: 'https://anais.github.io',
base: '/humana',
```

El sitio quedaría en: `https://anais.github.io/humana/`

> **¿Por qué `base`?** GitHub Pages publica el sitio en un subdirectorio
> (`/NOMBRE-DEL-REPO/`). Gracias a `base`, Astro expone `import.meta.env.BASE_URL`,
> que este proyecto usa en **todos** los enlaces internos e imágenes para que no se
> rompan bajo ese subdirectorio.

### 2. Crea el repositorio y súbelo

Crea un repositorio **vacío** en GitHub (sin README ni .gitignore) y luego, desde
la carpeta del proyecto:

```bash
git init
git add .
git commit -m "HUMANA: sitio inicial"
git branch -M main
git remote add origin https://github.com/USUARIO/NOMBRE-DEL-REPO.git
git push -u origin main
```

> El workflow usa `npm ci`, que necesita un `package-lock.json`. Ejecuta
> `npm install` **una vez** antes del primer commit para generarlo y asegúrate de
> incluirlo (`git add package-lock.json`).

### 3. Activa GitHub Pages

En GitHub: **Settings → Pages → Build and deployment → Source** → elige
**«GitHub Actions»**.

### 4. ¡Listo!

Cada `push` a `main` dispara el workflow
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que compila el
sitio y lo publica automáticamente. Sigue el progreso en la pestaña **Actions** de
tu repositorio. La primera publicación puede tardar 1–2 minutos.

---

## 🎨 Sistema de diseño

- **Tipografías:** [Archivo](https://fonts.google.com/specimen/Archivo) (titulares)
  y [Mulish](https://fonts.google.com/specimen/Mulish) (texto).
- **Paleta** (definida como variables CSS en `:root`, dentro de `Base.astro`):

  | Token        | Valor     | Uso                        |
  | ------------ | --------- | -------------------------- |
  | `--marino`   | `#0f2747` | Color principal de marca   |
  | `--lima`     | `#8ec641` | Acentos / llamadas a acción|
  | `--blanco`   | `#ffffff` | Fondos                     |
  | grises texto | `#46535f` `#56616f` `#7c8794` | Texto |
  | fondos suaves| `#f4f7f1` `#f7f9f5` | Secciones |

- Esquinas redondeadas (8–20px) y sombras difusas de baja opacidad.
- Totalmente **responsive**: las rejillas de 2 columnas pasan a 1 en móvil, el
  diagrama radial se reduce, la fila del reloj se envuelve y aparece un menú móvil
  a pantalla completa.

---

## ✅ Notas

- No requiere ningún framework de UI: solo Astro + JS vanilla.
- El menú móvil se cierra al pulsar un enlace, la **X**, la tecla **Escape** o al
  hacer clic fuera, y bloquea el scroll del cuerpo mientras está abierto.
- La cuenta regresiva apunta al **31 de diciembre de 2030, 23:59:59** y se
  actualiza cada segundo.
