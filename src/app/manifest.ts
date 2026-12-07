
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pokédex – Explore the Pokémon World",
    short_name: "Pokédex",
    description:
      "Discover Pokémon, explore their abilities, types, stats, and evolutions.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#16a34a",
    lang: "en",
  };
}
