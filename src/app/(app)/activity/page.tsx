import { activityFeed } from "@/data/mock-data";

const balanceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

export default function ActivityPage() {
  return (
    <>
      <header className="surface-section">
        <div>
          <h1 className="gradient-heading" style={{ fontSize: "1.75rem" }}>
            Activity timeline
          </h1>
          <p style={{ color: "var(--color-muted)", marginTop: "0.35rem" }}>
            Track every expense, payment, and update across your friends and groups.
          </p>
        </div>
      </header>

      <section className="card">
        <div className="section-title">
          <span>Most recent</span>
          <span style={{ color: "var(--color-muted)", fontSize: "0.75rem" }}>
            {activityFeed.length} events
          </span>
        </div>
        <ol
          className="activity-list"
          style={{ listStyle: "none", margin: 0, padding: 0 }}
          aria-live="polite"
        >
          {activityFeed.map((item) => (
            <li key={item.id} className="activity-item">
              <div className="activity-item__icon">
                {item.type === "payment" ? "✔" : "$"}
              </div>
              <p className="activity-item__title">{item.description}</p>
              <p className="activity-item__meta">
                {item.date} · {balanceFormatter.format(item.amount)}
              </p>
              <div style={{ gridColumn: "1 / -1", fontSize: "0.8rem", color: "var(--color-muted)" }}>
                {item.participants.join(", ")}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
