import { notFound } from "next/navigation";
import GroupDetailCard from "@/components/groups/GroupDetailCard";
import { groups } from "@/data/mock-data";

export default function GroupDetailPage({ params }: { params: { groupId: string } }) {
  const group = groups.find((candidate) => candidate.id === params.groupId);

  if (!group) {
    notFound();
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <header className="surface-section">
        <div>
          <h1 className="gradient-heading" style={{ fontSize: "1.75rem" }}>
            {group.name}
          </h1>
          <p style={{ color: "var(--color-muted)", marginTop: "0.35rem" }}>
            Manage balances, members, and expenses for this group.
          </p>
        </div>
      </header>

      <GroupDetailCard group={group} showEditActions={true} />
    </div>
  );
}
