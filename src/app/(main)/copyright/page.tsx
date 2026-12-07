
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Copyright Disclaimer | Pokédex",
  description:
    "Copyright information, intellectual property notices, and trademark disclaimer for the Pokédex website.",
};

const sections = [
  {
    title: "1. About This Website",
    content: (
      <p>
        Pokédex is an independent, fan-made educational project
        created to provide information about Pokémon, including
        species data, characteristics, and other related content.
        This website is not an official Pokémon product.
      </p>
    ),
  },
  {
    title: "2. Pokémon Intellectual Property",
    content: (
      <>
        <p>
          Pokémon, Pokémon character names, logos, artwork,
          images, sprites, and other related materials are
          trademarks and intellectual property of their
          respective owners, including Nintendo, Creatures Inc.,
          and GAME FREAK inc.
        </p>
        <p>
          All rights to these materials remain with their
          respective copyright and trademark holders.
          Their appearance on this website does not imply
          ownership or a claim of rights by this project.
        </p>
      </>
    ),
  },
  {
    title: "3. Original Content",
    content: (
      <>
        <p>
          Original content created specifically for this website,
          including its original text, code, design, and
          presentation, belongs to the website creator unless
          otherwise stated.
        </p>
        <p>
          Third-party materials displayed on this website are
          excluded from this claim and remain subject to their
          respective licenses and ownership rights.
        </p>
      </>
    ),
  },
  {
    title: "4. Third-Party Content and Data",
    content: (
      <>
        <p>
          This website uses third-party services and resources,
          including PokéAPI, to retrieve and display Pokémon
          information.
        </p>
        <p>
          Pokémon-related data, images, and other materials
          obtained through third-party sources remain subject
          to the rights and terms established by their
          respective owners and providers.
        </p>
        <p>
          For more information about the data provider, visit{" "}
          <a
            href="https://pokeapi.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:underline"
          >
            PokéAPI
          </a>.
        </p>
      </>
    ),
  },
  {
    title: "5. No Official Affiliation",
    content: (
      <p>
        This website is not affiliated with, endorsed by,
        sponsored by, or officially connected to Nintendo,
        The Pokémon Company, GAME FREAK inc., or Creatures Inc.
        All references to Pokémon and related properties are
        made for informational and fan-related purposes.
      </p>
    ),
  },
  {
    title: "6. Permitted Use",
    content: (
      <p>
        You may access and use this website for personal,
        educational, and informational purposes. Reproducing,
        redistributing, or commercially using original website
        content without permission is not permitted, except
        where applicable law allows otherwise. Third-party
        materials remain subject to their respective rights
        and licensing terms.
      </p>
    ),
  },
  {
    title: "7. Copyright Concerns and Requests",
    content: (
      <>
        <p>
          If you are a copyright or trademark owner, or an
          authorized representative, and believe that material
          displayed on this website infringes your rights,
          please contact us.
        </p>
        <p>
          We are willing to review legitimate requests and
          take appropriate action when necessary, including
          correcting attribution or removing disputed material.
        </p>
        <p>
          Please include the relevant material, its location
          on the website, and sufficient information to
          identify your rights and the nature of your request.
        </p>
        <p>
          You can submit a request through our{" "}
          <Link
            href="/contact"
            className="text-amber-400 hover:underline"
          >
            Contact page
          </Link>.
        </p>
      </>
    ),
  },
  {
    title: "8. Changes to This Disclaimer",
    content: (
      <p>
        We may update this Copyright Disclaimer when website
        content, services, or applicable requirements change.
        Any updates will be published on this page with a
        revised date.
      </p>
    ),
  },
];

export default function CopyrightDisclaimerPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      <header className="mb-10 space-y-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-green-500">
          Intellectual property
        </p>

        <h1 className="text-3xl font-bold sm:text-4xl">
          Copyright Disclaimer
        </h1>

        <p className="text-sm text-gray-500">
          Last updated: December 7, 2026
        </p>

        <p className="leading-7 text-gray-600 dark:text-gray-300">
          This Copyright Disclaimer explains the ownership
          of original website content, the use of third-party
          materials, and the relationship between this project
          and the Pokémon franchise.
        </p>
      </header>

      <div className="space-y-9">
        {sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-xl font-semibold">
              {section.title}
            </h2>

            <div className="space-y-3 leading-7 text-gray-600 dark:text-gray-300">
              {section.content}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
