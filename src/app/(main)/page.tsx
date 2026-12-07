import { ControllerIcon } from "@/components/icons/ControllerIcon";
import { IconsContainer } from "@/components/icons/IconsContainer";
import { MapIcon } from "@/components/icons/MapIcon";
import { SearchIcon } from "@/components/icons/SearchIcon";
import { TypesIcon } from "@/components/icons/TypesIcon";
import { Pagination } from "@/components/Pagination";
import SearchPokemon from "@/components/SearchPokemon";

export default function Home() {
  return (
    <>
      <section className=" mx-10 my-8">
        <h2 className="text-3xl font-bold mb-4">Welcome to the Pokémon World.</h2>
        <p className="text-xl font-semibold text-green-500">Your journey starts here.</p>
        <p>Welcome to our Pokédex, a place dedicated to exploring the fascinating world of Pokémon. Whether you're a longtime fan, a curious newcomer, or someone looking to learn more about these incredible creatures, this is the perfect place to start your journey.</p>
        <p>Our goal is to bring together useful information about Pokémon in an organized and accessible way, making it easier to discover their characteristics, abilities, types, evolutions, and much more.</p>
        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <IconsContainer title="Search Pokémon" description="Find and explore information about your favorite Pokémon.">
            <SearchIcon className="text-gray-500" />
          </IconsContainer>
          <IconsContainer title="Pokemon Regions" description="Discover the different regions of the Pokémon world.">
            <MapIcon className="text-gray-500" />
          </IconsContainer>
          <IconsContainer title="Types & Weaknesses" description="Understand type advantages and disadvantages.">
            <TypesIcon className="text-gray-500" />
          </IconsContainer>
          <IconsContainer title="Pokemon Games" description="Explore the games and their generations.">
            <ControllerIcon className="text-gray-500" />
          </IconsContainer>
        </div>
      </section>
      <SearchPokemon />
      <Pagination />
    </>
  );
}
