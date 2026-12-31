import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["**/*.test.{ts,tsx}"],
    // En Windows, el modo por defecto falla si la terminal abre la carpeta como
    // «c:» en vez de «C:». Con vmThreads funciona en los dos casos.
    pool: "vmThreads",
  },
});
