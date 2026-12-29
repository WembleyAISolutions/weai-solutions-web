/** Where a slot of the site map stands. `available` needs no tag. */
export type SlotStatus = "available" | "in development" | "pending";

export function StatusTag({ status }: { status: SlotStatus }) {
  if (status === "available") return null;
  return (
    <span className="inline-flex shrink-0 items-center rounded-full border border-line-strong bg-paper px-2.5 py-0.5 text-xs text-ink-soft">
      {status}
    </span>
  );
}
