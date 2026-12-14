import Link from "next/link";
import { site } from "@/content/site";
import { ThemeToggle } from "@/components/theme-toggle";

const nav = [
  { href: "/#analysis", label: "Analysis" },
  { href: "/#clients", label: "Client work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5 sm:py-6">
      <Link href="/" className="font-display text-[1.45rem] font-semibold leading-none tracking-[-0.03em] sm:text-[1.7rem]">
        {site.name}
      </Link>
      {/* On a phone the section links sit on their own row under the name. */}
      <nav
        aria-label="Sections"
        className="order-last w-full sm:order-none sm:ml-auto sm:w-auto"
      >
        <ul className="-ml-2 flex items-center sm:ml-0">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded px-2 py-2.5 text-[0.9rem] text-muted hover:text-ink sm:px-3 sm:py-2 sm:text-[0.95rem]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ThemeToggle />
    </header>
  );
}
