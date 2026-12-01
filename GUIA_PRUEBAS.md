# Guía de pruebas automáticas de ColorLab

Las pruebas están en `tests/colorLogic.test.js`. Comprueban la lógica que decide qué color debe mostrarse cuando el usuario presiona el botón.

Se ejecutan con:

```bash
npm test
```

GitHub Actions ejecuta este mismo comando durante la etapa **CI**. Si una prueba falla, BUILD y CD no se ejecutan.

## Las seis pruebas actuales

| Prueba | Qué comprueba | Por qué importa |
|---|---|---|
| La paleta contiene cuatro colores | `COLORS.length` es 4 | Verifica el tamaño esperado de la paleta. |
| Avanza al siguiente color | Desde el índice 0 pasa al 1 y desde el 1 al 2 | Comprueba el comportamiento normal del botón. |
| Vuelve al primer color | Desde el último índice vuelve al 0 | Evita que el recorrido se salga de la paleta. |
| Normaliza índices fuera del rango | Comprueba índices como 4 y -1 | Verifica el comportamiento ante índices inesperados. |
| Rechaza una cantidad inválida | Una paleta de cero elementos produce un error | Evita trabajar con una cantidad de colores imposible. |
| Rechaza un índice no entero | Un índice como 1.5 produce un error | Evita posiciones que no corresponden a un elemento de la lista. |

## ¿Qué pruebas se pueden modificar o agregar?

Las pruebas deben evolucionar cuando cambia el comportamiento esperado de la aplicación. No se trata de cambiar una prueba solo para que aparezca en verde.

Puedes agregar, por ejemplo:

### A. Verificar que cada color tenga nombre y código hexadecimal

Añade al final de `tests/colorLogic.test.js`:

```js
test("cada color tiene nombre y código hexadecimal válido", () => {
  for (const color of COLORS) {
    assert.ok(color.name.trim().length > 0);
    assert.match(color.hex, /^#[0-9A-F]{6}$/i);
  }
});
```

Esta prueba comprueba que ningún color esté incompleto y que su código tenga el formato hexadecimal de seis dígitos.

### B. Comprobar que los colores no estén repetidos

```js
test("los códigos de color son únicos", () => {
  const codes = COLORS.map(color => color.hex.toUpperCase());
  assert.equal(new Set(codes).size, COLORS.length);
});
```

Esta prueba evita que dos opciones de la paleta tengan el mismo código.

### C. Comprobar el avance desde el tercer color

```js
test("avanza del tercer color al último", () => {
  assert.equal(nextColorIndex(2), 3);
});
```

Esta prueba amplía la comprobación del recorrido normal.

## Demostración de una prueba que falla

Para mostrar por qué CI es importante, puedes hacer una modificación temporal:

1. Abre `tests/colorLogic.test.js`.
2. En la prueba **avanza al siguiente color**, cambia esta expectativa:

   ```js
   assert.equal(nextColorIndex(0), 1);
   ```

   Por esta:

   ```js
   assert.equal(nextColorIndex(0), 2);
   ```

3. Ejecuta `npm test`: verás que una prueba falla.
4. Envía temporalmente ese cambio a GitHub.

**Resultado esperado:** CI queda en rojo y BUILD/CD no se ejecutan, porque dependen de que las pruebas pasen.

5. Restaura el valor correcto (`1`), vuelve a hacer commit y push.
6. Comprueba que CI, BUILD y CD vuelvan a quedar en verde.

Esta es una demostración intencional: después de observar el fallo, debes restaurar la prueba.

## ¿Qué no están probando estas pruebas?

Las seis pruebas actuales son **pruebas unitarias de la lógica JavaScript**. No abren un navegador ni verifican visualmente que el botón responda o que el diseño se vea bien.

Para comprobar la interfaz en un navegador se podrían incorporar pruebas de extremo a extremo con herramientas como Playwright, pero eso añade configuración y no es necesario para este mini laboratorio.

## Idea clave

Una prueba automática expresa una expectativa sobre el comportamiento del programa. CI ejecuta esas pruebas cada vez que se envía un cambio; así detecta errores antes de publicar una nueva versión.
