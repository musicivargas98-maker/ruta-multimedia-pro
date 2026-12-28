# Ruta Multimedia: De Bases a Senior

Aplicación web instalable (**PWA**) minimalista en tema oscuro para gestionar de forma integral la ruta profesional y académica de **Ingeniería Multimedia (UNAD + Extras)** integrada con la **Base SENA (60 RAPs)**, entregables de portafolio real y líneas de profundización.

## Funcionalidades principales

- **Dashboard interactivo**:
  - **Progreso Global Real** (UNAD + Extras) con anillo SVG animado, barra segmentada y desglose por origen y subtemas.
  - **Base SENA**: avance oficial (`59/60 aprobados`, `1 por evaluar`) contrastado con la barra independiente de **Dominio Práctico Real** (`nivel_real`).
  - **Qué estudiar hoy**: recomendación automática del siguiente módulo activo/pendiente con acceso en un clic.
  - **Mini gráfico por niveles (0–4)**: avance por nivel clicable para saltar directo a cada sección.
- **Mapa por Niveles (0–4)** con línea de tiempo visual, tarjetas colapsables, roles desbloqueados, filtros por origen (`UNAD`, `EXTRA`, `Todos`), estado (`pendiente`, `reforzando`, `dominado`) y buscador en vivo.
- **Búsqueda rápida (`Ctrl+K` o `/`)**: paleta de comandos con navegación por teclado sobre los 51 módulos y los 60 RAPs del SENA.
- **Ficha de módulo (Drawer lateral / modal móvil)**: control segmentado de estado, checklist interactivo de subtemas con barra interna, editor de **Nota Feynman** con indicador de autoguardado y panel integrado de **RAPs del SENA vinculados** (`sena_refs`).
- **Base SENA (60 RAPs)**: 10 competencias agrupadas con filtros por categoría, estado oficial y dominio real, más enlace directo a cursos UNAD relacionados.
- **Portafolio y Empleo**: entregables obligatorios por nivel con validación de URLs `https://`, estado visual (`Sin entregar` / `Publicado`), acceso externo y nivel de preparación para cargos remotos.
- **Electivos y Profundización**: comparativa exclusiva de las 4 Líneas de Profundización (destacando tarifa de créditos de Especialización/Maestría), mapa de los 10 espacios electivos y checklist de electivos básicos y complementarios.
- **Persistencia local + Respaldo JSON**: guardado automático en `localStorage`, **Exportar JSON**, **Importar JSON** y **Restablecer progreso** con modal de confirmación.
- **PWA instalable**: `manifest.json`, ícono SVG vectorial y `sw.js` para abrir como app independiente en escritorio y móvil.

## Stack tecnológico

- **React 18** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (iconografía)
- **Inter** + **JetBrains Mono**
- Datos dinámicos en `src/data/curriculum.json` y `src/data/sena_raps.json`

## Desarrollo local

```bash
npm install
npm run dev
```

Compilación de producción:

```bash
npm run build
npm run preview
```

> **Nota en Windows PowerShell:** si tu política de ejecución bloquea `npm.ps1`, ejecuta `npm.cmd install`, `npm.cmd run dev` y `npm.cmd run build`.

## Despliegue en Vercel (plan gratuito)

El proyecto incluye `vercel.json` preconfigurado para rutas SPA:

1. Sube este repositorio a GitHub.
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio.
3. Vercel detectará automáticamente **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Haz clic en **Deploy**; cada `git push` a `main` actualizará la app automáticamente.
