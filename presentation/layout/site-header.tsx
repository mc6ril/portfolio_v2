import Link from "next/link";
import { profile } from "@/domains/portfolio/content/profile";
import { ActionLink } from "@/shared/ui/action-link";

const navItems = [
  { label: "Work", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export const SiteHeader = () => {
  return (
    <header className="border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="min-w-0 text-sm font-black text-neutral-950">
          {profile.name}
        </Link>

        <nav className="hidden items-center gap-1 sm:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-bold text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ActionLink
          href={`mailto:${profile.email}`}
          variant="secondary"
          className="h-10 px-3"
        >
          Contact
        </ActionLink>
      </div>
    </header>
  );
};
