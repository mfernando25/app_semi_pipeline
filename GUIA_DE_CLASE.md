# Guía rápida para la clase: ColorLab y CI/CD

**Duración sugerida:** 20–25 minutos  
**Requisitos para los estudiantes:** navegador y conexión a Internet. No necesitan instalar nada ni clonar el repositorio.

## Antes de empezar

- Aplicación: https://mfernando25.github.io/app_semi_pipeline/
- Repositorio: https://github.com/mfernando25/app_semi_pipeline
- Ejecuciones: https://github.com/mfernando25/app_semi_pipeline/actions

Pide a los estudiantes que abran la aplicación y prueben el botón **Cambiar color**.

## Explicación: tres etapas

### 1. CI — Integración continua: comprobar

GitHub Actions descarga el código y ejecuta seis pruebas automáticas con Node.js.

**Pregunta al grupo:** ¿Cómo sabemos que un cambio no rompió una parte importante de la aplicación?

**Idea clave:** antes de publicar, comprobamos automáticamente que la lógica principal sigue funcionando. Si las pruebas fallan, las etapas siguientes no se ejecutan.

### 2. BUILD — Construcción: preparar

El workflow reúne los archivos web de la carpeta `site/`, comprueba que exista `index.html` y crea un artefacto llamado `github-pages`.

**Pregunta al grupo:** ¿Qué necesita recibir el servicio de publicación para mostrar la página?

**Idea clave:** esta etapa prepara una versión empaquetada y lista para desplegar. El artefacto es el resultado que pasa a la siguiente etapa.

### 3. CD — Despliegue continuo: publicar

GitHub Pages recibe el artefacto y publica los archivos. Al terminar, la aplicación está disponible en la URL pública.

**Pregunta al grupo:** ¿Qué tiene que hacer un usuario para recibir la nueva versión de una web publicada?

**Idea clave:** el usuario no descarga el código fuente ni ejecuta el pipeline. Solo abre o actualiza la página en el navegador.

## Demostración del docente

1. Con la aplicación abierta por los estudiantes, abre el repositorio en VS Code.
2. Cambia un texto visible en `site/index.html`, por ejemplo el título de la aplicación.
3. Guarda y envía el cambio a la rama `main`:

   ```bash
   git add .
   git commit -m "Actualizar mensaje de ColorLab"
   git push
   ```

4. Abre la pestaña **Actions** y muestra cómo avanzan, en orden, CI, BUILD y CD.
5. Cuando las tres etapas estén verdes, pide a los estudiantes que refresquen la página.

Si el navegador muestra la versión anterior, haz una recarga forzada (Ctrl + F5). La propagación y la caché pueden causar un pequeño retraso.

## Cierre

Pide al grupo completar oralmente esta frase:

**“Cuando envío un cambio de código, primero se ________, después se ________ y finalmente se ________.”**

Respuesta esperada: prueba, prepara/construye y publica/despliega.

## Qué deben recordar

- **CI:** verifica automáticamente el cambio.
- **BUILD:** prepara el producto que se va a publicar.
- **CD:** despliega el producto para que los usuarios lo utilicen.

El laboratorio usa una aplicación frontend estática. GitHub Pages aloja los archivos publicados; no ejecuta un backend ni una base de datos.
