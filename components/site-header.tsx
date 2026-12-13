"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/profile";

const items = [
  { href: "/projects", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: profile.cvs.main.href, label: "CV" },
];

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="st-head">
      <Link className="handle" href="/" aria-current={pathname === "/" ? "page" : undefined}>
        <Image className="avatar" src={profile.avatar} alt="" width={24} height={24} loading="eager" />
        {profile.handle}
      </Link>
      <nav aria-label="Main">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname.startsWith(item.href) ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
        <ThemeToggle className="theme" />
      </nav>
    </header>
  );
}
