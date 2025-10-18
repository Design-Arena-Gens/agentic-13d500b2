"use client";

import { useMemo, useState } from "react";
import { categories, currencies, friends, groups } from "@/data/mock-data";

const participantOptions = [
  ...friends.map((friend) => ({ id: `friend-${friend.id}`, name: friend.name, type: "friend" })),
  ...groups.map((group) => ({ id: `group-${group.id}`, name: group.name, type: "group" }))
];

const splitOptions = [
  { value: "equal", label: "Split equally" },
  { value: "percentage", label: "Split by percentage" },
  { value: "shares", label: "Split by shares" }
] as const;

type SplitType = (typeof splitOptions)[number]["value"];

type FormError = {
  field: string;
  message: string;
};

export default function NewExpensePage() {
  const [splitType, setSplitType] = useState<SplitType>("equal");
  const [selectedParticipantIds, setSelectedParticipantIds] = useState<string[]>([]);
  const [formError, setFormError] = useState<FormError | null>(null);

  const participantSummary = useMemo(() => {
    if (selectedParticipantIds.length === 0) {
      return "No participants selected";
    }

    return `${selectedParticipantIds.length} participant${selectedParticipantIds.length === 1 ? "" : "s"}`;
  }, [selectedParticipantIds]);

  function toggleParticipant(participantId: string) {
    setSelectedParticipantIds((prev) =>
      prev.includes(participantId)
        ? prev.filter((id) => id !== participantId)
        : [...prev, participantId]
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const amount = Number(formData.get("amount"));
    if (!Number.isFinite(amount) || amount <= 0) {
      setFormError({ field: "amount", message: "Enter a valid amount greater than 0." });
      return;
    }

    if (selectedParticipantIds.length === 0) {
      setFormError({ field: "participants", message: "Select at least one friend or group." });
      return;
    }

    setFormError(null);

    const payload = {
      description: formData.get("description"),
      amount,
      date: formData.get("date"),
      category: formData.get("category"),
      currency: formData.get("currency"),
      splitType,
      notes: formData.get("notes"),
      participants: selectedParticipantIds
    };

    console.info("Expense ready to submit", payload);
    event.currentTarget.reset();
    setSelectedParticipantIds([]);
  }

  return (
    <section className="card card--elevated" style={{ marginTop: "1rem" }}>
      <header style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        <h1 className="gradient-heading" style={{ fontSize: "1.75rem", margin: 0 }}>
          Add expense
        </h1>
        <p style={{ color: "var(--color-muted)", fontSize: "0.9rem" }}>
          Capture the details, choose who it is for, and Splitwise will do the calculations.
        </p>
      </header>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1.25rem", marginTop: "1.5rem" }} noValidate>
        <div className="form-field">
          <label htmlFor="description">Description</label>
          <input id="description" name="description" placeholder="E.g. Weekly groceries" required />
        </div>

        <div className="section-grid">
          <div className="form-field">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              name="amount"
              inputMode="decimal"
              placeholder="0.00"
              required
              aria-invalid={formError?.field === "amount"}
              aria-describedby={formError?.field === "amount" ? "amount-error" : undefined}
            />
            {formError?.field === "amount" ? (
              <span id="amount-error" style={{ color: "var(--color-negative)", fontSize: "0.8rem" }}>
                {formError.message}
              </span>
            ) : null}
          </div>
          <div className="form-field">
            <label htmlFor="currency">Currency</label>
            <select id="currency" name="currency" defaultValue={currencies[0]?.code}>
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} · {currency.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="section-grid">
          <div className="form-field">
            <label htmlFor="date">Date</label>
            <input id="date" name="date" type="date" defaultValue={new Date().toISOString().slice(0, 10)} />
          </div>
          <div className="form-field">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" defaultValue={categories[0] ?? "Other"}>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset
          style={{
            display: "grid",
            gap: "0.75rem",
            border: "none",
            padding: 0,
            margin: 0
          }}
        >
          <legend style={{ fontWeight: 700, fontSize: "1rem" }}>Split type</legend>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            {splitOptions.map((option) => {
              const isActive = splitType === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSplitType(option.value)}
                  className="pill-button"
                  aria-pressed={isActive}
                  style={{
                    flex: "1 1 180px",
                    background: isActive
                      ? "linear-gradient(135deg, var(--color-primary), var(--color-secondary))"
                      : "rgba(49, 120, 198, 0.08)",
                    color: isActive ? "#ffffff" : "var(--color-primary)",
                    boxShadow: isActive ? "var(--shadow-soft)" : "none"
                  }}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          {splitType === "percentage" ? (
            <p style={{ color: "var(--color-muted)", fontSize: "0.85rem" }}>
              Assign percentages after selecting participants. Totals must add up to 100%.
            </p>
          ) : null}
          {splitType === "shares" ? (
            <p style={{ color: "var(--color-muted)", fontSize: "0.85rem" }}>
              Enter how many shares each person covers. We will divide the expense proportionally.
            </p>
          ) : null}
        </fieldset>

        <section className="card" style={{ margin: 0 }} aria-labelledby="participant-heading">
          <div className="section-title" id="participant-heading">
            <span>Participants</span>
            <span style={{ color: "var(--color-muted)", fontSize: "0.85rem" }}>{participantSummary}</span>
          </div>
          {formError?.field === "participants" ? (
            <div role="alert" style={{ color: "var(--color-negative)", fontSize: "0.8rem" }}>
              {formError.message}
            </div>
          ) : null}
          <ul className="list" role="list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {participantOptions.map((participant) => {
              const isSelected = selectedParticipantIds.includes(participant.id);

              return (
                <li key={participant.id} role="listitem">
                  <button
                    type="button"
                    onClick={() => toggleParticipant(participant.id)}
                    className="list-item"
                    aria-pressed={isSelected}
                    style={{
                      width: "100%",
                      border: isSelected
                        ? "2px solid rgba(49, 120, 198, 0.38)"
                        : "1px solid transparent",
                      justifyContent: "flex-start",
                      gap: "1rem"
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                      <span style={{ fontWeight: 600 }}>{participant.name}</span>
                      <span style={{ fontSize: "0.8rem", color: "var(--color-muted)" }}>
                        {participant.type === "friend" ? "Friend" : "Group"}
                      </span>
                    </div>
                    <span
                      className={isSelected ? "balance-positive" : "balance-negative"}
                      style={{ fontWeight: 700 }}
                    >
                      {isSelected ? "Added" : "Tap to include"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="form-field">
          <label htmlFor="notes">Notes</label>
          <textarea id="notes" name="notes" rows={3} placeholder="Add a note for your friends" />
        </div>

        <div className="form-field">
          <label htmlFor="receipt">Attach receipt (optional)</label>
          <input id="receipt" name="receipt" type="file" accept="image/*" />
          <span style={{ color: "var(--color-muted)", fontSize: "0.8rem" }}>
            JPEG, PNG or HEIC up to 10 MB.
          </span>
        </div>

        <button type="submit" className="pill-button" style={{ justifySelf: "flex-start" }}>
          Save expense
        </button>
      </form>
    </section>
  );
}
