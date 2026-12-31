import type { Category } from "../types";

// Los datos guardan la categoría en inglés; aquí se traduce solo para mostrarla.
const CATEGORY_LABELS: Record<Category["name"], string> = {
  Adventure: "Aventura",
  Nature: "Naturaleza",
  Culture: "Cultura",
  Food: "Gastronomía",
  Wellness: "Bienestar",
};

export function getCategoryLabel(name: Category["name"]) {
  return CATEGORY_LABELS[name];
}
