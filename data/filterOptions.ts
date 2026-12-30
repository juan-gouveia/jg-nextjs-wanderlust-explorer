import { MOCK_EXPERIENCES } from "./experiences";

export const categories = [
  ...new Set(MOCK_EXPERIENCES.map((experience) => experience.category.name)),
];

export const countries = [
  ...new Set(MOCK_EXPERIENCES.map((experience) => experience.destination.country)),
];

export const citiesByCountry: Record<string, string[]> = Object.fromEntries(
  countries.map((country) => [
    country,
    [
      ...new Set(
        MOCK_EXPERIENCES.filter(
          (experience) => experience.destination.country === country
        ).map((experience) => experience.destination.city)
      ),
    ],
  ])
);

// Una ciudad solo es válida si hay país seleccionado y pertenece a ese país.
export function getValidCity(country: string, city: string) {
  const cities = citiesByCountry[country] ?? [];
  return cities.includes(city) ? city : "";
}
