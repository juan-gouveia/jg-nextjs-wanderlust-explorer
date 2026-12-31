import { describe, expect, it } from "vitest";
import { getValidCity } from "./filterOptions";

describe("getValidCity", () => {
  it("devuelve la ciudad si pertenece al país", () => {
    expect(getValidCity("España", "Sevilla")).toBe("Sevilla");
  });

  it("descarta una ciudad de otro país", () => {
    expect(getValidCity("Perú", "Madrid")).toBe("");
  });

  it("descarta la ciudad si no hay país", () => {
    expect(getValidCity("", "Madrid")).toBe("");
  });

  it("descarta la ciudad si el país no existe", () => {
    expect(getValidCity("Atlántida", "Madrid")).toBe("");
  });

  it("no devuelve ninguna ciudad si solo hay país", () => {
    expect(getValidCity("España", "")).toBe("");
  });
});
