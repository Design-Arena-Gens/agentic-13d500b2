"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { friends } from "@/data/mock-data";

const balanceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

export default function FriendsPage() {
  const [query, setQuery] = useState("");
  const [selectedFriendId, setSelectedFriendId] = useState<string | null>(friends[0]?.id ?? null);

  const trimmedQuery = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!trimmedQuery) {
      return friends;
    }

    return friends.filter((friend) => friend.name.toLowerCase().includes(trimmedQuery));
  }, [trimmedQuery]);
  const showError = trimmedQuery.length > 0 && results.length === 0;
  const listToRender = useMemo(() => (showError ? [] : results), [results, showError]);

  useEffect(() => {
    if (showError) {
      setSelectedFriendId(null);
      return;
    }

    if (listToRender.length === 0) {
      setSelectedFriendId(null);
      return;
    }

    if (!selectedFriendId || !listToRender.some((friend) => friend.id === selectedFriendId)) {
      setSelectedFriendId(listToRender[0]?.id ?? null);
    }
  }, [listToRender, selectedFriendId, showError]);

  const selectedFriend = showError
    ? null
    : listToRender.find((friend) => friend.id === selectedFriendId) ?? null;

  return (
    <>
      <header className="surface-section">
        <div>
          <h1 className="gradient-heading" style={{ fontSize: "1.75rem" }}>
            Friends & balances
          </h1>
          <p style={{ color: "var(--color-muted)", marginTop: "0.35rem" }}>
            Search, add, and settle with the people you share expenses with.
          </p>
        </div>
        <div className="form-field">
          <label htmlFor="friend-search">Search friends</label>
          <input
            id="friend-search"
            type="search"
            placeholder="Search by name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-invalid={showError}
            aria-describedby={showError ? "friend-search-error" : undefined}
          />
          {showError ? (
            <span id="friend-search-error" style={{ color: "var(--color-negative)", fontSize: "0.8rem" }}>
              No friends found with that name. Try a different spelling.
            </span>
          ) : null}
        </div>
        <Link href="/friends/new" className="pill-button" style={{ alignSelf: "flex-start" }}>
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add friend
        </Link>
      </header>

      <section className="card">
        <div className="section-title">
          <span>All friends</span>
          <span style={{ color: "var(--color-muted)", fontSize: "0.75rem" }}>
            {listToRender.length} total
          </span>
        </div>
        <ul className="list" role="list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {showError ? (
            <li className="empty-state" role="alert">
              No matches. Invite a friend or adjust your search.
            </li>
          ) : null}
          {listToRender.map((friend) => {
            const isActive = selectedFriendId === friend.id;

            return (
              <li key={friend.id} role="listitem">
                <button
                  type="button"
                  onClick={() => setSelectedFriendId(friend.id)}
                  className="list-item"
                  style={{
                    border: isActive ? "2px solid rgba(49, 120, 198, 0.35)" : "1px solid transparent",
                    textAlign: "left",
                    cursor: "pointer",
                    width: "100%"
                  }}
                  aria-pressed={isActive}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: "2.8rem",
                        height: "2.8rem",
                        borderRadius: "50%",
                        background: `linear-gradient(135deg, ${friend.avatarColor}, ${friend.avatarColor}99)`,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontWeight: 700
                      }}
                    >
                      {friend.name
                        .split(" ")
                        .map((segment) => segment[0])
                        .join("")}
                    </span>
                    <div className="list-item__meta">
                      <span style={{ fontWeight: 600 }}>{friend.name}</span>
                      <span style={{ fontSize: "0.85rem", color: "var(--color-muted)" }}>
                        {friend.sharedExpenses.length} shared expenses
                      </span>
                    </div>
                  </div>
                  <span
                    className={friend.balance >= 0 ? "balance-positive" : "balance-negative"}
                    style={{ fontWeight: 700 }}
                  >
                    {balanceFormatter.format(friend.balance)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {selectedFriend ? <FriendDetails friend={selectedFriend} /> : null}
    </>
  );
}

type FriendDetailsProps = {
  friend: (typeof friends)[number];
};

function FriendDetails({ friend }: FriendDetailsProps) {
  return (
    <section className="card card--elevated" aria-labelledby={`friend-${friend.id}-heading`}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 id={`friend-${friend.id}-heading`} style={{ margin: 0 }}>
            {friend.name}
          </h2>
          <p style={{ color: "var(--color-muted)", marginTop: "0.25rem", fontSize: "0.85rem" }}>
            {friend.sharedExpenses.length} shared expenses
          </p>
        </div>
        <span
          className={friend.balance >= 0 ? "balance-positive" : "balance-negative"}
          style={{ fontSize: "1.15rem", fontWeight: 700 }}
        >
          {balanceFormatter.format(friend.balance)}
        </span>
      </div>

      <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem", flexWrap: "wrap" }}>
        <button className="pill-button" type="button" style={{ flex: "1 1 140px" }}>
          Settle up
        </button>
        <Link
          href="/activity"
          className="pill-button"
          style={{
            flex: "1 1 140px",
            background: "rgba(49, 120, 198, 0.08)",
            color: "var(--color-primary)",
            boxShadow: "none"
          }}
        >
          View history
        </Link>
      </div>

      <ul style={{ listStyle: "none", padding: 0, margin: "0.75rem 0 0", display: "grid", gap: "0.75rem" }}>
        {friend.sharedExpenses.map((expense) => (
          <li
            key={expense.id}
            style={{
              padding: "0.9rem 1.1rem",
              borderRadius: "var(--radius-md)",
              background: "rgba(248, 250, 252, 0.9)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "0.75rem"
            }}
          >
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>{expense.description}</p>
              <p style={{ margin: 0, color: "var(--color-muted)", fontSize: "0.8rem" }}>
                {new Date(expense.date).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric"
                })}
              </p>
            </div>
            <span
              className={expense.status === "settled" ? "balance-positive" : "balance-negative"}
              style={{ fontWeight: 700 }}
            >
              {balanceFormatter.format(expense.amount)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
