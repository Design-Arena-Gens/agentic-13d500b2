import Link from "next/link";
import { balanceOverview, activityFeed, groups } from "@/data/mock-data";

const balanceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

export default function DashboardPage() {
  const recentActivity = activityFeed.slice(0, 3);

  return (
    <>
      <header className="card blurred-banner" aria-labelledby="dashboard-heading">
        <div>
          <p className="badge">Welcome back</p>
          <h1 id="dashboard-heading" className="gradient-heading" style={{ fontSize: "2rem" }}>
            Your balances at a glance
          </h1>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "1rem",
            marginTop: "0.5rem"
          }}
        >
          <BalanceIndicator
            title="Total balance"
            amount={balanceOverview.totalBalance}
            tone={balanceOverview.totalBalance >= 0 ? "positive" : "negative"}
            description="Net across groups and friends"
          />
          <BalanceIndicator
            title="You are owed"
            amount={balanceOverview.youAreOwed}
            tone="positive"
            description="Friends owe you back"
          />
          <BalanceIndicator
            title="You owe"
            amount={balanceOverview.youOwe}
            tone="negative"
            description="You need to settle"
          />
          <div
            style={{
              borderRadius: "var(--radius-lg)",
              padding: "1rem",
              background: "rgba(255, 255, 255, 0.55)",
              display: "flex",
              flexDirection: "column",
              gap: "0.35rem",
              justifyContent: "center"
            }}
          >
            <span style={{ fontWeight: 700 }}>Keep bills fair</span>
            <span style={{ fontSize: "0.85rem", color: "var(--color-muted)" }}>
              Add expenses as soon as you share them to stay on top of things.
            </span>
          </div>
        </div>
        <Link className="pill-button" href="/expense/new">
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
          Add expense
        </Link>
      </header>

      <section className="surface-section">
        <div className="surface-section__header">
          <div>
            <p className="surface-section__title">Hot groups</p>
            <p className="surface-section__description">Where balances keep moving</p>
          </div>
          <Link href="/groups" className="inline-action">
            View all
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>
        <div className="list-scroll">
          {groups.map((group) => (
            <article key={group.id} className="card list-scroll__item">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: "1.05rem"
                  }}
                >
                  {group.name}
                </span>
                <span
                  className={group.balance >= 0 ? "balance-positive" : "balance-negative"}
                  style={{ fontWeight: 700 }}
                >
                  {balanceFormatter.format(group.balance)}
                </span>
              </div>
              <p style={{ color: "var(--color-muted)", fontSize: "0.85rem" }}>
                {group.members.length} members · Last expense {group.expenses[0]?.date ?? "—"}
              </p>
              <Link href={`/groups/${group.id}`} className="inline-action">
                Open group
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="surface-section">
        <div className="surface-section__header">
          <div>
            <p className="surface-section__title">Recent activity</p>
            <p className="surface-section__description">Stay on top of new expenses</p>
          </div>
          <Link href="/activity" className="inline-action">
            See timeline
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>
        <div className="activity-list">
          {recentActivity.map((activity) => (
            <article key={activity.id} className="activity-item">
              <div className="activity-item__icon">
                {activity.type === "payment" ? "✔" : "$"}
              </div>
              <p className="activity-item__title">{activity.description}</p>
              <p className="activity-item__meta">
                {activity.date} · {balanceFormatter.format(activity.amount)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

type BalanceIndicatorProps = {
  title: string;
  amount: number;
  tone: "positive" | "negative";
  description: string;
};

function BalanceIndicator({ title, amount, tone, description }: BalanceIndicatorProps) {
  const formatter = balanceFormatter;

  return (
    <div
      role="group"
      aria-label={`${title} ${formatter.format(amount)}`}
      style={{
        borderRadius: "var(--radius-lg)",
        padding: "1rem",
        background: "rgba(255, 255, 255, 0.6)",
        display: "flex",
        flexDirection: "column",
        gap: "0.3rem"
      }}
    >
      <span style={{ fontSize: "0.85rem", color: "var(--color-muted)", fontWeight: 600 }}>
        {title}
      </span>
      <strong
        style={{
          fontSize: "1.35rem",
          color: tone === "positive" ? "var(--color-positive)" : "var(--color-negative)"
        }}
      >
        {formatter.format(amount)}
      </strong>
      <span style={{ fontSize: "0.8rem", color: "var(--color-muted)" }}>{description}</span>
    </div>
  );
}
