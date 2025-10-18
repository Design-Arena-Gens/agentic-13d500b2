"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const hideOnPaths = new Set(["/expense/new", "/friends/new"]);

export default function FloatingAddButton() {
  const pathname = usePathname();

  if (hideOnPaths.has(pathname)) {
    return null;
  }

  return (
    <Link href="/expense/new" className="floating-add-button" aria-label="Add a new expense">
      <svg
        aria-hidden="true"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 5v14M5 12h14" />
      </svg>
    </Link>
  );
}
