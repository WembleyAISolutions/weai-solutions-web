/** Numbered steps in one hairline grid. */
export function StepList({
  steps,
  columns,
}: {
  steps: readonly { readonly id: string; readonly label: string; readonly text: string }[];
  columns: string;
}) {
  return (
    <ol className={"mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line " + columns}>
      {steps.map((s, i) => (
        <li key={s.id} className="bg-paper-raised p-6">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent">{String(i + 1).padStart(2, "0")}</p>
          <p className="mt-3 font-semibold text-ink">{s.label}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
