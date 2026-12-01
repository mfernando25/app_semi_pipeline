# ColorLab — Mini laboratorio CI/CD

Una pequeña aplicación web para demostrar cómo un cambio de código se prueba, se prepara y se publica automáticamente.

**Aplicación:** https://mfernando25.github.io/app_semi_pipeline/

## El pipeline tiene tres etapas

1. **CI — Ejecutar pruebas:** GitHub Actions ejecuta seis pruebas automáticas para comprobar la lógica de la aplicación. Si alguna falla, las siguientes etapas no se ejecutan.
2. **BUILD — Preparar sitio:** reúne los archivos de `site/`, comprueba que exista `index.html` y crea el artefacto `github-pages`.
3. **CD — Publicar en GitHub Pages:** despliega ese artefacto y deja la nueva versión disponible para los usuarios.

El workflow está en `.github/workflows/deploy.yml`.

## Guías del laboratorio

- [Guía de clase: cómo explicar CI, BUILD y CD](./GUIA_DE_CLASE.md)
- [Guía de cambios: ideas sencillas para modificar la web](./GUIA_CAMBIOS.md)
- [Guía de pruebas: qué comprueba CI y cómo ampliar las pruebas](./GUIA_PRUEBAS.md)

## Ejecutar las pruebas localmente

Requiere Node.js 20 o superior.

```bash
npm test
```

Para abrir la aplicación localmente, sirve la carpeta `site` con cualquier servidor estático. Por ejemplo:

```bash
npx serve site
```

## Publicación

GitHub Pages debe tener **Settings → Pages → Source: GitHub Actions**.

Cada `git push` a `main` activa las tres etapas del pipeline.

## Actividad en clase

1. Los estudiantes abren la aplicación y prueban el botón **Cambiar color**.
2. El docente modifica un texto en `site/index.html` o un estilo en `site/styles.css`.
3. El docente ejecuta `git add .`, `git commit -m "Actualizar ColorLab"` y `git push`.
4. El grupo observa las tres etapas en **Actions**.
5. Cuando CI, BUILD y CD están en verde, los estudiantes refrescan la página y ven la actualización.

> Nota: si el navegador conserva la versión anterior, realiza una recarga forzada con Ctrl + F5. GitHub Pages aloja contenido estático; este laboratorio no ejecuta backend ni base de datos.
