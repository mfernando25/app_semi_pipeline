# Guía de cambios para la demostración

Usa esta guía para hacer cambios pequeños y visibles en ColorLab. La idea es modificar **una sola cosa por vez**, hacer un commit y observar cómo avanza el pipeline.

Aplicación publicada: https://mfernando25.github.io/app_semi_pipeline/

## Cambios sencillos

### 1. Cambiar el título principal

**Archivo:** `site/index.html`

Busca:

```html
<h1>Un pequeño cambio.<br><span>Un gran recorrido.</span></h1>
```

Prueba con:

```html
<h1>Del código.<br><span>A todo el mundo.</span></h1>
```

**Efecto:** cambia el mensaje principal de la página. Es fácil de localizar y explicar.

### 2. Cambiar el texto del botón

**Archivo:** `site/index.html`

Busca:

```html
Cambiar color
```

Prueba con:

```html
¡Quiero otro color!
```

**Efecto:** cambia la etiqueta del botón, pero su funcionamiento se mantiene.

### 3. Cambiar el color inicial

**Archivo:** `site/colorLogic.js`

En el primer elemento de `COLORS`, cambia:

```js
{ name: "Azul eléctrico", hex: "#3563F6" }
```

Por ejemplo:

```js
{ name: "Rojo coral", hex: "#EF476F" }
```

**Efecto:** al abrir o refrescar la web, el primer color será rojo coral. El botón seguirá recorriendo la paleta.

### 4. Cambiar el mensaje inferior

**Archivo:** `site/index.html`

Busca el texto:

```html
Hay más colores por descubrir.
```

Cámbialo por:

```html
¡Sigue experimentando!
```

**Efecto:** cambia el mensaje que aparece junto al botón.

### 5. Cambiar el fondo de la zona de color

**Archivo:** `site/styles.css`

Busca el selector `.color-stage` y modifica el valor de `min-height`, por ejemplo de `210px` a `250px`.

**Efecto:** el panel de color se verá más alto.

## Cómo publicar cada cambio

Haz un solo cambio, guarda el archivo y ejecuta:

```bash
git add .
git commit -m "Cambiar título principal"
git push
```

Puedes adaptar el mensaje del commit al cambio realizado, siempre en español y de forma breve.

Después:

1. Abre la pestaña **Actions** del repositorio.
2. Entra en la ejecución más reciente.
3. Observa CI, BUILD y CD.
4. Espera a que las tres etapas terminen correctamente.
5. Refresca la aplicación. Si no ves el cambio, usa **Ctrl + F5**.

## Recomendación para la clase

Haz los cambios por separado. Así los estudiantes podrán asociar cada actualización visible con un commit y una ejecución concreta del pipeline.

No cambies el workflow durante esta demostración: las pausas de 7 segundos están ahí para que se puedan observar las etapas.
