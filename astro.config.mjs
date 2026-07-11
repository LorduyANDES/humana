import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // ⚠️ GITHUB PAGES — REEMPLAZA estos dos valores antes de publicar:
  //
  //   USUARIO          → tu usuario u organización de GitHub
  //   NOMBRE-DEL-REPO  → el nombre exacto del repositorio
  //
  // Ejemplo: si tu usuario es "anais" y el repo se llama "humana",
  //   site: 'https://anais.github.io',
  //   base: '/humana',
  //
  // El sitio quedaría publicado en: https://anais.github.io/humana/
  //
  // Gracias a `base`, Astro expone `import.meta.env.BASE_URL` (= '/NOMBRE-DEL-REPO/')
  // que usamos en TODOS los enlaces internos e imágenes para que no se rompan
  // bajo el subdirectorio del repositorio.
  site: 'https://lorduyandes.github.io',
  base: '/humana',

  // Genera URLs con barra final coherentes (mejor para GitHub Pages).
  trailingSlash: 'ignore',
});
