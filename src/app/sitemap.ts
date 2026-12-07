
import type { MetadataRoute } from "next";

const BASE_URL = "https://pokedex-hazel-rho.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/support`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/cookie-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/copyright`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  try {
    const response = await fetch(
      "https://pokeapi.co/api/v2/pokemon-species?limit=2000",
      {
        next: { revalidate: 86400 },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch Pokémon species.");
    }

    const data: {
      results: { name: string; url: string }[];
    } = await response.json();

    const pokemonPages: MetadataRoute.Sitemap = data.results.map(
      (pokemon) => {
        const id = pokemon.url.split("/").filter(Boolean).pop();

        return {
          url: `${BASE_URL}/pokemon/${id}`,
          changeFrequency: "monthly",
          priority: 0.8,
        };
      }
    );

    return [...staticPages, ...pokemonPages];
  } catch (error) {
    console.error("Error generating Pokémon sitemap:", error);
    return staticPages;
  }
}
