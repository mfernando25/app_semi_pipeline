# ColorLab — Mini laboratorio CI/CD

Una pequeña aplicación web para demostrar cómo un cambio en el código puede pasar por pruebas automáticas (CI) y publicarse automáticamente (CD).

## ¿Qué veremos?

1. **Aplicación:** una página que cambia de color al presionar un botón.
2. **GitHub:** repositorio donde se almacena el código.
3. **CI:** GitHub Actions ejecuta seis pruebas automáticas.
4. **CD:** si las pruebas pasan, GitHub Pages publica la nueva versión.
5. **Usuario:** los estudiantes refrescan la página y ven el cambio, sin instalar ni actualizar archivos.

## Ejecutar localmente

Requiere Node.js 20 o superior.

```bash
npm test
```

Para abrir la aplicación localmente, sirve la carpeta `site` con cualquier servidor estático. Por ejemplo:

```bash
npx serve site
```

## Pipeline

El workflow está en `.github/workflows/deploy.yml`.

- El job `test` se ejecuta primero.
- El job `deploy` depende de que las pruebas terminen correctamente.
- Los archivos publicados están en `site/`.

## Publicación inicial

En GitHub, entra a **Settings → Pages** y configura **Source: GitHub Actions**.

Después de cada `git push` a `main`, el pipeline probará y publicará automáticamente la aplicación.

## Actividad en clase

1. Abre la URL publicada y prueba el botón.
2. Observa el workflow en la pestaña **Actions**.
3. El docente cambia un texto o color en `site/index.html` o `site/styles.css`.
4. El docente hace `git add .`, `git commit` y `git push`.
5. Observa cómo se ejecutan las pruebas y luego el despliegue.
6. Refresca la página para ver la nueva versión.

> Nota: el navegador puede conservar archivos en caché durante unos instantes. Si el cambio no aparece, realiza una recarga forzada.
