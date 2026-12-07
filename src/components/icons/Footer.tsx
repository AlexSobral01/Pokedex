
import Link from "next/link";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Support", href: "/support" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Copyright Disclaimer", href: "/copyright" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-700/60 bg-slate-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-3">

        {/* About */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">
            Pokédex
          </h2>

          <p className="max-w-sm text-sm leading-7 text-gray-400">
            Explore the Pokémon universe, discover different
            species, learn about their characteristics, and
            explore the world of Pokémon.
          </p>
        </div>

        {/* Explore */}
        <div className="space-y-4">
          <h3 className="font-semibold text-white">
            Explore
          </h3>

          <ul className="space-y-3 text-sm">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-green-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div className="space-y-4">
          <h3 className="font-semibold text-white">
            Legal
          </h3>

          <ul className="space-y-3 text-sm">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-green-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-center text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            © {new Date().getFullYear()} Pokédex. All rights reserved.
          </p>

          <p>
            Pokémon and all related properties belong to their
            respective owners. This is an unofficial fan project.
          </p>
        </div>
      </div>
    </footer>
  );
}
