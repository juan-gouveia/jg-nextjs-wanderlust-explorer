"use client";

import { MOCK_EXPERIENCES } from "../data/experiences";
import useFavorites from "../hooks/useFavorites";
import ExperienceCard from "./ExperienceCard";

const FEATURED_COUNT = 3;

// Las mejor valoradas; ante empate se mantiene el orden original de los datos.
const featuredExperiences = [...MOCK_EXPERIENCES]
  .sort((a, b) => b.rating - a.rating)
  .slice(0, FEATURED_COUNT);

export default function FeaturedExperiences() {
  const { favoriteIds, toggleFavorite } = useFavorites();

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {featuredExperiences.map((experience) => (
        <ExperienceCard
          key={experience.id}
          experience={experience}
          isFavorite={favoriteIds.has(experience.id)}
          onToggleFavorite={() => toggleFavorite(experience.id)}
        />
      ))}
    </div>
  );
}
