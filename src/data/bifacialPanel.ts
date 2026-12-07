export const BIFACIAL_PANEL = [
  "Panel Bifacial LONGi bifacial de 615W",
  "Eficiencia del módulo del 22.8%",
  "Tecnología bifacial del 80 ±5%",
  "Doble vidrio templado de 2.0 + 2.0 mm",
  "Garantía de Potencia de 30 años",
  "Garantía de materiales de 12 años",
] as const;

export type BifacialPanel = (typeof BIFACIAL_PANEL)[number];
