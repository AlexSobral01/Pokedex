import { ControllerIcon } from "@/components/icons/ControllerIcon";
import { Footer } from "@/components/icons/Footer";
import { IconsContainer } from "@/components/icons/IconsContainer";
import { MapIcon } from "@/components/icons/MapIcon";
import { SearchIcon } from "@/components/icons/SearchIcon";
import { TypesIcon } from "@/components/icons/TypesIcon";
import { Pagination } from "@/components/Pagination";
import SearchPokemon from "@/components/SearchPokemon";

export default function Home() {
  return (
    <>
      <section className="mx-10 my-8">
        <h1 className="text-3xl font-bold my-4">Welcome to the Pokémon World.</h1>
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
      <section className="mx-10 my-8">
        <h3 className="text-xl font-bold my-4">Understanding Pokémon Type Matchups (Generation VI Onward)</h3>
        <table className="w-full border border-gray-300 rounded-lg text-white overflow-hidden">
          <thead className="bg-cyan-800">
            <tr className="p-4">
              <th className="border border-gray-500 py-1 px-2">Tipo Atacante</th>
              <th className="border border-gray-500 py-1 px-2">Super eficaz contra</th>
              <th className="border border-gray-500 py-1 px-2">Pouco eficaz contra</th>
              <th className="border border-gray-500 py-1 px-2">Imune</th>
            </tr>
          </thead>
          <tbody className="bg-cyan-950">
            <tr>
              <td className="p-4"><b>Normal</b></td>
              <td className="p-4">—</td>
              <td className="p-4">Rock, Steel</td>
              <td className="p-4">Ghost</td>
            </tr>
            <tr>
              <td className="p-4"><b>Fire</b></td>
              <td className="p-4">Grass, Ice, Bug, Steel</td>
              <td className="p-4">Fire, Water, Rock, Dragon</td>
              <td className="p-4">—</td>
            </tr>
            <tr>
              <td className="p-4"><b>Water</b></td>
              <td className="p-4">Fire, Ground, Rock</td>
              <td className="p-4">Water, Grass, Dragon</td>
              <td className="p-4">—</td>
            </tr>
            <tr>
              <td className="p-4"><b>Electric</b></td>
              <td className="p-4">Water, Flying</td>
              <td className="p-4">Electric, Grass, Dragon</td>
              <td className="p-4">Ground</td>
            </tr>
            <tr>
              <td className="p-4"><b>Grass</b></td>
              <td className="p-4">Water, Ground, Rock</td>
              <td className="p-4">Fire, Grass, Poison, Flying, Bug, Dragon, Steel</td>
              <td className="p-4">—</td>
            </tr>
            <tr>
              <td className="p-4"><b>Ice</b></td>
              <td className="p-4">Grass, Ground, Flying, Dragon</td>
              <td className="p-4">Fire, Water, Ice, Steel</td>
              <td className="p-4">—</td>
            </tr>
            <tr>
              <td className="p-4"><b>Fighting</b></td>
              <td className="p-4">Normal, Ice, Rock, Dark, Steel</td>
              <td className="p-4">Poison, Flying, Psychic, Bug, Fairy</td>
              <td className="p-4">Ghost</td>
            </tr>
            <tr>
              <td className="p-4"><b>Poison</b></td>
              <td className="p-4">Grass, Fairy</td>
              <td className="p-4">Poison, Ground, Rock, Ghost</td>
              <td className="p-4">Steel</td>
            </tr>
            <tr>
              <td className="p-4"><b>Ground</b></td>
              <td className="p-4">Fire, Electric, Poison, Rock, Steel</td>
              <td className="p-4">Grass, Bug</td>
              <td className="p-4">Flying</td>
            </tr>
            <tr>
              <td className="p-4"><b>Flying</b></td>
              <td className="p-4">Grass, Fighting, Bug</td>
              <td className="p-4">Electric, Rock, Steel</td>
              <td className="p-4">—</td>
            </tr>
            <tr>
              <td className="p-4"><b>Psychic</b></td>
              <td className="p-4">Fighting, Poison</td>
              <td className="p-4">Psychic, Steel</td>
              <td className="p-4">Dark</td>
            </tr>
            <tr>
              <td className="p-4"><b>Bug</b></td>
              <td className="p-4">Grass, Psychic, Dark</td>
              <td className="p-4">Fire, Fighting, Poison, Flying, Ghost, Steel, Fairy</td>
              <td className="p-4">—</td>
            </tr>
            <tr>
              <td className="p-4"><b>Rock</b></td>
              <td className="p-4">Fire, Ice, Flying, Bug</td>
              <td className="p-4">Fighting, Ground, Steel</td>
              <td className="p-4">—</td>
            </tr>
            <tr>
              <td className="p-4"><b>Ghost</b></td>
              <td className="p-4">Psychic, Ghost</td>
              <td className="p-4">Dark</td>
              <td className="p-4">Normal</td>
            </tr>
            <tr>
              <td className="p-4"><b>Dragon</b></td>
              <td className="p-4">Dragon</td>
              <td className="p-4">Steel</td>
              <td className="p-4">Fairy</td>
            </tr>
            <tr>
              <td className="p-4"><b>Dark</b></td>
              <td className="p-4">Psychic, Ghost</td>
              <td className="p-4">Fighting, Dark, Fairy</td>
              <td className="p-4">—</td>
            </tr>
            <tr>
              <td className="p-4"><b>Steel</b></td>
              <td className="p-4">Ice, Rock, Fairy</td>
              <td className="p-4">Fire, Water, Electric, Steel</td>
              <td className="p-4">—</td>
            </tr>
            <tr>
              <td className="p-4"><b>Fairy</b></td>
              <td className="p-4">Fighting, Dragon, Dark</td>
              <td className="p-4">Fire, Poison, Steel</td>
              <td className="p-4">—</td>
            </tr>
          </tbody>
        </table>
      </section>
      <SearchPokemon />
      <Pagination />
      <Footer />
    </>
  );
}
