
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Copyright Disclaimer | Pokédex",
  description:
    "Copyright disclaimer for this independent Pokémon fan-made project.",
};

const sections = [
  {
    title: "1. About This Website",
    content: (
      <p>
        Pokédex is an independent, fan-made project created out of personal
        interest and appreciation for the Pokémon franchise.
        <br /><br />
        This website is maintained by a Pokémon fan for informational and
        educational purposes. It is not an official Pokémon website and is
        not affiliated with, endorsed by, sponsored by, or associated with
        The Pokémon Company, Nintendo, Game Freak, or Creatures Inc.
      </p>
    ),
  },
  {
    title: "2. Pokémon Intellectual Property",
    content: (
      <p>
        Pokémon, Pokémon character names, images, artwork, sprites, logos,
        trademarks, and all related intellectual property belong to their
        respective owners.
        <br /><br />
        This website does not claim ownership of any Pokémon-related
        intellectual property, nor does it claim to hold any license,
        authorization, or permission to use these materials.
        <br /><br />
        All rights remain with their respective copyright and trademark
        holders.
      </p>
    ),
  },
  {
    title: "3. Third-Party Content and Resources",
    content: (
      <p>
        This website may display Pokémon-related information, images,
        sprites, and other resources obtained through third-party services,
        including{" "}
        <Link
          href="https://pokeapi.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-500 hover:underline"
        >
          PokéAPI
        </Link>
        .
        <br /><br />
        Such materials remain the property of their respective owners and
        are subject to their applicable copyrights, licenses, and terms
        of use.
      </p>
    ),
  },
  {
    title: "4. Advertising and Website Maintenance",
    content: (
      <p>
        This website may display third-party advertisements, including
        advertisements provided by Google AdSense.
        <br /><br />
        Advertising is used as a means of supporting hosting, maintenance,
        and other operational costs associated with keeping this fan
        project available online.
        <br /><br />
        The presence of advertisements does not imply ownership of,
        affiliation with, or authorization to commercially use any
        Pokémon-related intellectual property.
      </p>
    ),
  },
  {
    title: "5. Original Website Content",
    content: (
      <p>
        Original code, written descriptions, design elements, and other
        content independently created for this website belong to their
        respective authors, unless otherwise stated.
        <br /><br />
        This does not include Pokémon-related materials or other
        third-party content, which remain subject to their respective
        owners&apos; rights.
      </p>
    ),
  },
  {
    title: "6. Copyright Concerns",
    content: (
      <p>
        If you are a copyright or trademark owner, or an authorized
        representative, and believe that material displayed on this website
        infringes your rights, please contact us through our{" "}
        <Link
          href="/support"
          className="text-green-500 hover:underline"
        >
          Support page
        </Link>
        .
        <br /><br />
        Please include sufficient information to identify the material in
        question and its location on the website.
        <br /><br />
        We take legitimate copyright concerns seriously and will review
        appropriate requests and take action when necessary.
      </p>
    ),
  },
  {
    title: "7. Changes to This Disclaimer",
    content: (
      <p>
        This disclaimer may be updated from time to time to reflect
        changes to the website, its content, or applicable requirements.
      </p>
    ),
  },
];

export default function CopyrightPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <header className="mb-10">
        <h1 className="mb-3 text-3xl font-bold text-slate-900 dark:text-white">
          Copyright Disclaimer
        </h1>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          Last updated: December 7, 2026
        </p>
      </header>

      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              {section.title}
            </h2>

            <div className="text-sm leading-7 text-slate-600 dark:text-slate-300">
              {section.content}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
