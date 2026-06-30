# Changelog

Todas las modificaciones notables de este proyecto se documentan en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y este proyecto sigue el [Versionado Semántico](https://semver.org/lang/es/).

## [1.0.0] - 2026-06-30

Primera versión pública del portfolio personal de Javier López Velasco.

### Añadido

#### Base del proyecto

- Configuración de **Tailwind CSS v4** mediante el plugin oficial `@tailwindcss/vite`.
- Alias de importación `@/` (en `vite.config.js` y `jsconfig.json`).
- Integración de **shadcn/ui** (componentes `Button`, `Card`, `Dialog`, `Tooltip`).
- Utilidad `cn()` (`clsx` + `tailwind-merge`).
- Archivos `.jsx` nombrados en **PascalCase**.
- Diseño **responsive** (móvil, tablet y escritorio).

#### Diseño y tema

- Tema **claro/oscuro** con `ThemeProvider`, persistencia en `localStorage` y
  detección de la preferencia del sistema operativo (incluye reacción en vivo
  a los cambios del SO en modo «sistema»).
- Paleta de color **estilo Cyberpunk 2077** (rojo neón como color principal y
  amarillo como color de acento `--cyber`).
- **Logotipo «JavierDev»** y **favicon propio** (grafo de nodos estilo n8n con
  los colores cyberpunk).
- Animaciones de entrada al hacer scroll con **Framer Motion** (se repiten al
  volver a entrar en pantalla, también al subir).

#### Internacionalización

- Sistema de idiomas propio y ligero (**español / inglés**) con `LanguageProvider`.
- Diccionario de textos de interfaz en `src/i18n/ui.js`.
- Contenido personal bilingüe en `src/data/portfolio.js` (campos `{ es, en }`).
- Selector de idioma con **banderas SVG** (`country-flag-icons`) que muestra el
  idioma actual.

#### Secciones

- **Hero**: presentación a dos columnas con foto de perfil en marco octagonal
  estilo cyberpunk, resplandor de neón y conectores tipo n8n.
- **Sobre mí**: biografía profesional.
- **Skills**: carrusel horizontal infinito (marquee) en 3 filas con direcciones
  alternas; cada tecnología con su icono y color de marca.
- **Experiencia**: línea de tiempo con logo de empresa, puesto, fechas,
  descripción expandible y tecnologías.
- **Proyectos**: tarjetas con logo/icono, descripción expandible y chips de
  tecnología; enlaces a demo y repositorio cuando existen.
- **Formación**: educación reglada y certificaciones (con logo de la entidad y
  enlace a la credencial).
- **Contacto**: llamada a la acción con email y visor de CV.
- **Navbar** fijo con efecto acrílico, navegación con iconos, toggles de idioma
  y tema, y **menú desplegable (hamburguesa) en móvil**.
- **Footer** con navegación, redes sociales, botón de CV y «volver arriba».

#### Funcionalidades

- **Visor de CV en PDF** con `react-pdf`, cargado de forma diferida
  (code-splitting) para no penalizar la carga inicial.
- Iconos de tecnologías centralizados en `src/lib/TechIcons.jsx`
  (`react-icons`: Simple Icons, Font Awesome y Tabler).
- Iconos sociales (GitHub, LinkedIn) con su color de marca.
- **Tooltips** accesibles (Radix) y etiquetas `aria` en los controles.
- Descripción expandible/colapsable (`ExpandableText`): el botón «Ver más»
  aparece solo cuando el texto se desborda realmente (se mide el elemento).

### Notas técnicas

- Workaround en `vite.config.js`: se fuerza la build CJS de `@griffel` (usado
  por `@fluentui/react-icons`) para evitar un error de `export *` con el
  bundler de Vite 8 (rolldown).

[1.0.0]: https://github.com/normalxxnavi
