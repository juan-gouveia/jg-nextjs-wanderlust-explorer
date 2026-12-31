import { act, cleanup, renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import useFavorites from "./useFavorites";

const STORAGE_KEY = "wanderlust-favorite-ids";

function saveInStorage(value: string) {
  window.localStorage.setItem(STORAGE_KEY, value);
}

function readFromStorage() {
  return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
}

describe("useFavorites", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("empieza sin favoritos", () => {
    const { result } = renderHook(() => useFavorites());

    expect(result.current.favoriteIds.size).toBe(0);
  });

  it("añade un favorito y lo guarda", () => {
    const { result } = renderHook(() => useFavorites());

    act(() => result.current.toggleFavorite("exp-001"));

    expect([...result.current.favoriteIds]).toEqual(["exp-001"]);
    expect(readFromStorage()).toEqual(["exp-001"]);
  });

  it("quita un favorito sin tocar los demás", () => {
    saveInStorage('["exp-001","exp-002"]');
    const { result } = renderHook(() => useFavorites());

    act(() => result.current.toggleFavorite("exp-001"));

    expect([...result.current.favoriteIds]).toEqual(["exp-002"]);
    expect(readFromStorage()).toEqual(["exp-002"]);
  });

  it("recupera los favoritos guardados en una visita anterior", () => {
    saveInStorage('["exp-001","exp-002"]');
    const { result } = renderHook(() => useFavorites());

    expect([...result.current.favoriteIds]).toEqual(["exp-001", "exp-002"]);
  });

  it("mantiene sincronizados los componentes que usan el hook", () => {
    const card = renderHook(() => useFavorites());
    const profile = renderHook(() => useFavorites());

    act(() => card.result.current.toggleFavorite("exp-001"));

    expect(profile.result.current.favoriteIds.has("exp-001")).toBe(true);
  });

  it("se actualiza cuando otra pestaña cambia los favoritos", () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      saveInStorage('["exp-003"]');
      window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
    });

    expect([...result.current.favoriteIds]).toEqual(["exp-003"]);
  });

  it.each([
    ["JSON mal formado", "{no es json"],
    ["un valor que no es una lista", '{"id":"exp-001"}'],
    ["una lista con elementos que no son texto", "[1,2]"],
  ])("ignora datos dañados: %s", (_description, value) => {
    saveInStorage(value);
    const { result } = renderHook(() => useFavorites());

    expect(result.current.favoriteIds.size).toBe(0);
  });

  it("isHydrated es false en el servidor y true en el navegador", () => {
    function HydrationState() {
      return <p>{String(useFavorites().isHydrated)}</p>;
    }

    expect(renderToString(<HydrationState />)).toBe("<p>false</p>");

    const { result } = renderHook(() => useFavorites());
    expect(result.current.isHydrated).toBe(true);
  });
});
