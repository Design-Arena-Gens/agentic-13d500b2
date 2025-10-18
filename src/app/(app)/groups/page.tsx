"use client";

import { useEffect, useMemo, useState } from "react";
import { groups } from "@/data/mock-data";
import GroupDetailCard from "@/components/groups/GroupDetailCard";

const balanceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

export default function GroupsPage() {
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(groups[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);

  const filteredGroups = useMemo(() => {
    const trimmed = query.trim().toLowerCase();

    if (!trimmed) {
      return groups;
    }

    return groups.filter((group) => group.name.toLowerCase().includes(trimmed));
  }, [query]);

  useEffect(() => {
    if (filteredGroups.length === 0) {
      return;
    }

    if (!filteredGroups.some((group) => group.id === selectedGroupId)) {
      setSelectedGroupId(filteredGroups[0]?.id ?? null);
    }
  }, [filteredGroups, selectedGroupId]);

  const currentGroup = filteredGroups.find((group) => group.id === selectedGroupId) ?? null;

  return (
    <>
      <header className="surface-section">
        <div>
          <h1 className="gradient-heading" style={{ fontSize: "1.75rem" }}>
            Groups
          </h1>
          <p style={{ color: "var(--color-muted)", marginTop: "0.35rem" }}>
            Track trips, households, and shared budgets with organized groups.
          </p>
        </div>
        <div className="form-field">
          <label htmlFor="group-search">Search groups</label>
          <input
            id="group-search"
            type="search"
            placeholder="Search by group name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <button
          type="button"
          className="pill-button"
          onClick={() => setShowCreateForm((prev) => !prev)}
          style={{ alignSelf: "flex-start" }}
        >
          {showCreateForm ? "Close builder" : "Create group"}
        </button>
        {showCreateForm ? <CreateGroupForm /> : null}
      </header>

      <section className="card">
        <div className="section-title">
          <span>All groups</span>
          <span style={{ color: "var(--color-muted)", fontSize: "0.75rem" }}>
            {filteredGroups.length} total
          </span>
        </div>
        <ul className="list" role="list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {filteredGroups.length === 0 ? (
            <li className="empty-state" role="alert">
              No groups match this search. Try a different name.
            </li>
          ) : null}
          {filteredGroups.map((group) => {
            const isActive = group.id === selectedGroupId;

            return (
              <li key={group.id} role="listitem">
                <button
                  type="button"
                  onClick={() => setSelectedGroupId(group.id)}
                  className="list-item"
                  aria-pressed={isActive}
                  style={{
                    border: isActive ? "2px solid rgba(49, 120, 198, 0.35)" : "1px solid transparent",
                    textAlign: "left",
                    width: "100%"
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <span style={{ fontWeight: 600 }}>{group.name}</span>
                    <span style={{ fontSize: "0.85rem", color: "var(--color-muted)" }}>
                      {group.members.length} members · {group.expenses.length} expenses
                    </span>
                  </div>
                  <span
                    className={group.balance >= 0 ? "balance-positive" : "balance-negative"}
                    style={{ fontWeight: 700 }}
                  >
                    {balanceFormatter.format(group.balance)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {currentGroup ? <GroupDetailCard group={currentGroup} /> : null}
    </>
  );
}

function CreateGroupForm() {
  return (
    <form
      className="card"
      style={{
        width: "100%",
        transition: "transform var(--transition-base)",
        transform: "translateY(0)"
      }}
    >
      <h2 style={{ margin: 0 }}>Name your group</h2>
      <p style={{ color: "var(--color-muted)", fontSize: "0.85rem" }}>
        Use a descriptive title (e.g. “Ski Trip 2024”) so everyone knows what this is for.
      </p>
      <div className="form-field">
        <label htmlFor="group-name">Group name</label>
        <input id="group-name" name="group-name" placeholder="E.g. Summer Getaway" required />
      </div>
      <div className="form-field">
        <label htmlFor="group-members">Invite friends</label>
        <textarea
          id="group-members"
          name="group-members"
          rows={3}
          placeholder="Add emails or names separated by commas"
        />
      </div>
      <button type="submit" className="pill-button" style={{ alignSelf: "flex-start" }}>
        Create group
      </button>
    </form>
  );
}
