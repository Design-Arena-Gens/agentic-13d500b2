export default function NewFriendPage() {
  return (
    <section className="card card--elevated" style={{ marginTop: "1rem" }}>
      <h1 className="gradient-heading" style={{ fontSize: "1.75rem", marginTop: 0 }}>
        Add a friend
      </h1>
      <p style={{ color: "var(--color-muted)", fontSize: "0.9rem" }}>
        Share their name and contact details so you can start splitting expenses together.
      </p>

      <form style={{ display: "grid", gap: "1rem", marginTop: "1.25rem" }}>
        <div className="form-field">
          <label htmlFor="friend-name">Friend name</label>
          <input id="friend-name" name="friend-name" placeholder="E.g. Jamie Lee" required />
        </div>
        <div className="form-field">
          <label htmlFor="friend-email">Email</label>
          <input
            id="friend-email"
            name="friend-email"
            type="email"
            placeholder="E.g. jamie@example.com"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="friend-note">Message (optional)</label>
          <textarea
            id="friend-note"
            name="friend-note"
            rows={4}
            placeholder="Add a short note to share context"
          />
        </div>
        <button type="submit" className="pill-button" style={{ justifySelf: "flex-start" }}>
          Send invite
        </button>
      </form>
    </section>
  );
}
