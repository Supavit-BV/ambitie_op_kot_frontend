"use client";

import { Show, UserButton, useUser } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SiteHeaderProps {
  search?: string;
  onSearchChange?: (value: string) => void;
}

const NAV_TABS = [
  { href: "/", label: "Kaart" },
  { href: "/events", label: "Events" },
] as const;

/** Segmented control with a sliding highlight behind the active tab, styled
 * after startupmap.one's top nav. */
function NavTabs() {
  const pathname = usePathname();
  const activeIndex = Math.max(
    NAV_TABS.findIndex((tab) => tab.href === pathname),
    0,
  );

  return (
    <nav className="relative flex shrink-0 rounded-full bg-cream/10 p-1">
      <span
        aria-hidden
        className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-cream transition-transform duration-200 ease-out"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {NAV_TABS.map((tab, index) => (
        <Link
          key={tab.href}
          href={tab.href}
          className={`relative z-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            index === activeIndex ? "text-brand" : "text-cream/80 hover:text-cream"
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}

function PersonIcon() {
  return (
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
  );
}

function DashboardIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  );
}

/** Clerk's own account menu (sign out, manage account, ...) for everyone;
 * admins additionally get an "Admin dashboard" entry in that same menu. */
function AccountControl() {
  const { user } = useUser();
  const isAdmin = user?.publicMetadata?.role === "admin";

  return (
    <UserButton>
      {isAdmin && (
        <UserButton.MenuItems>
          <UserButton.Link
            label="Admin dashboard"
            href="/dashboard"
            labelIcon={<DashboardIcon />}
          />
        </UserButton.MenuItems>
      )}
    </UserButton>
  );
}

export default function SiteHeader({ search, onSearchChange }: SiteHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-brand-secondary bg-brand px-4 text-cream">
      <Link href="/" className="shrink-0">
        <Image src="/logo.png" alt="Ambitie op Kot" width={80} height={40} priority />
      </Link>

      <NavTabs />

      {onSearchChange && (
        <div className="mx-auto w-full max-w-md">
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Zoek op naam of adres..."
            className="w-full rounded-full border border-cream/30 bg-cream/10 px-4 py-2 text-sm text-cream outline-none placeholder:text-cream/60 focus:border-cream"
          />
        </div>
      )}

      <div className="ml-auto flex shrink-0 items-center">
        <Show when="signed-out">
          <Link
            href="/sign-in"
            aria-label="Inloggen"
            title="Inloggen"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/40 text-cream transition-colors hover:bg-cream/10"
          >
            <PersonIcon />
          </Link>
        </Show>
        <Show when="signed-in">
          <AccountControl />
        </Show>
      </div>
    </header>
  );
}
