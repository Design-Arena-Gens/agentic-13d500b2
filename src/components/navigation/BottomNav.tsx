"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import styles from "./bottom-nav.module.css";

const iconPaths = {
  grid: "M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v6H4zM14 15h6v6h-6z",
  users: "M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18-11a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM23 21v-2a4 4 0 0 0-3-3.85",
  layers: "m12 2 8 4-8 4-8-4 8-4Zm0 8 8 4-8 4-8-4",
  clock: "M12 7v5l3 3M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
} as const;

type NavIcon = keyof typeof iconPaths;

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "grid" },
  { href: "/friends", label: "Friends", icon: "users" },
  { href: "/groups", label: "Groups", icon: "layers" },
  { href: "/activity", label: "Activity", icon: "clock" }
] satisfies Array<{ href: Route; label: string; icon: NavIcon }>;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="bottom-nav">
      {navItems.map((item) => {
        const isRootDashboard = pathname === "/" && item.href === "/dashboard";
        const matchesNestedRoute = pathname.startsWith(`${item.href}/`);
        const isActive = isRootDashboard || pathname === item.href || matchesNestedRoute;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={[
              styles.navItem,
              "bottom-nav__item",
              isActive ? "bottom-nav__item--active" : ""
            ].join(" ")}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={iconPaths[item.icon]} />
            </svg>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default BottomNav;
