"use client";

import { Show, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

interface SiteHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export default function SiteHeader({ search, onSearchChange }: SiteHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-sand bg-cream px-4 text-brand">
      <Link href="/" className="shrink-0">
        <Image src="/logo.png" alt="Ambitie op Kot" width={80} height={40} priority />
      </Link>

      <nav className="flex items-center gap-1">
        <span className="rounded-full bg-brand px-3 py-1.5 text-sm font-medium text-cream">
          Kaart
        </span>
      </nav>

      <div className="mx-auto w-full max-w-md">
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Zoek op naam of adres..."
          className="w-full rounded-full border border-sand bg-sand/40 px-4 py-2 text-sm text-brand outline-none placeholder:text-brand/50 focus:border-brand"
        />
      </div>

      <Show when="signed-out">
        <Link
          href="/sign-in"
          aria-label="Inloggen"
          title="Inloggen"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sand text-brand transition-colors hover:bg-sand/60"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.5-7 8-7s8 3 8 7" />
          </svg>
        </Link>
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </header>
  );
}
