import type { ReactNode } from "react";
import BottomNav from "@/components/navigation/BottomNav";
import FloatingAddButton from "@/components/common/FloatingAddButton";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main>{children}</main>
      <FloatingAddButton />
      <div className="tab-bar-spacer" aria-hidden="true" />
      <BottomNav />
    </>
  );
}
