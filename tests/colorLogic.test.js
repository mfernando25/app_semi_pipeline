import test from "node:test";
import assert from "node:assert/strict";
import { COLORS, nextColorIndex } from "../site/colorLogic.js";

test("la paleta inicial contiene cuatro colores", () => {
  assert.equal(COLORS.length, 4);
});

test("avanza al siguiente color", () => {
  assert.equal(nextColorIndex(0), 1);
  assert.equal(nextColorIndex(1), 2);
});

test("vuelve al primer color después del último", () => {
  assert.equal(nextColorIndex(3), 0);
});

test("admite índices fuera del rango", () => {
  assert.equal(nextColorIndex(4), 1);
  assert.equal(nextColorIndex(-1), 3);
});

test("rechaza una cantidad de colores inválida", () => {
  assert.throws(() => nextColorIndex(0, 0), /entero positivo/);
});

test("rechaza un índice no entero", () => {
  assert.throws(() => nextColorIndex(1.5), /entero/);
});