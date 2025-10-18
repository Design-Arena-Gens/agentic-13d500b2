import Link from "next/link";
import type { Group } from "@/data/mock-data";

const balanceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

type GroupDetailCardProps = {
  group: Group;
  showEditActions?: boolean;
};

export default function GroupDetailCard({ group, showEditActions = true }: GroupDetailCardProps) {
  return (
    <section className="card card--elevated" aria-labelledby={`group-${group.id}-heading`}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem"
        }}
      >
        <div>
          <h2 id={`group-${group.id}-heading`} style={{ margin: 0 }}>
            {group.name}
          </h2>
          <p style={{ color: "var(--color-muted)", margin: "0.25rem 0 0", fontSize: "0.85rem" }}>
            {group.members.join(", ")}
          </p>
        </div>
        <span
          className={group.balance >= 0 ? "balance-positive" : "balance-negative"}
          style={{ fontSize: "1.15rem", fontWeight: 700 }}
        >
          {balanceFormatter.format(group.balance)}
        </span>
      </header>

      {showEditActions ? (
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.75rem", flexWrap: "wrap" }}>
          <Link
            href={`/expense/new?group=${encodeURIComponent(group.id)}`}
            className="pill-button"
            style={{ flex: "1 1 160px" }}
          >
            Add group expense
          </Link>
          <button
            className="pill-button"
            type="button"
            style={{
              flex: "1 1 160px",
              background: "rgba(49, 120, 198, 0.08)",
              color: "var(--color-primary)",
              boxShadow: "none"
            }}
          >
            Edit group
          </button>
        </div>
      ) : null}

      <h3 style={{ margin: "1.25rem 0 0.5rem" }}>Shared expenses</h3>
      {group.expenses.length === 0 ? (
        <div className="empty-state">No expenses yet. Be the first to add one.</div>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "0.75rem" }}>
          {group.expenses.map((expense) => (
            <li
              key={expense.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "0.75rem",
                background: "rgba(248, 250, 252, 0.9)",
                padding: "1rem 1.1rem",
                borderRadius: "var(--radius-md)"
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
                  {" · Paid by "}
                  <strong>{expense.payer}</strong>
                </p>
              </div>
              <span style={{ fontWeight: 700 }}>{balanceFormatter.format(expense.amount)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
