export const COLORS = [
  { name: "Azul eléctrico", hex: "#3563F6" },
  { name: "Verde menta", hex: "#16A085" },
  { name: "Naranja solar", hex: "#F39C4A" },
  { name: "Violeta creativo", hex: "#9B6DDB" },
  { name: "Violeta creativo", hex: "#3f1f6b" }
];

export function nextColorIndex(currentIndex, total = COLORS.length) {
  if (!Number.isInteger(total) || total < 1) {
    throw new Error("La cantidad de colores debe ser un entero positivo.");
  }

  if (!Number.isInteger(currentIndex)) {
    throw new Error("El índice actual debe ser un entero.");
  }

  return ((currentIndex % total) + total) % total === total - 1
    ? 0
    : ((currentIndex % total) + total) % total + 1;
}