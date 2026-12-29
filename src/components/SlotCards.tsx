import { StatusTag, type SlotStatus } from "./StatusTag";

export interface Slot {
  readonly id: string;
  readonly label: string;
  readonly text: string;
  readonly status: SlotStatus;
  readonly link?: { readonly label: string; readonly href: string };
}

/** Cards for the slots of a page. A slot that is not finished says so and leads to Contact, never to a dead link. */
export function SlotCards({ slots, columns = "sm:grid-cols-2 lg:grid-cols-3" }: { slots: readonly Slot[]; columns?: string }) {
  return (
    <ul className={"mt-12 grid gap-4 " + columns}>
      {slots.map((s) => (
        <li key={s.id} id={s.id} className="card flex scroll-mt-24 flex-col p-6">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-ink">{s.label}</h3>
            <StatusTag status={s.status} />
          </div>
          <p className="mt-3 grow text-sm leading-relaxed text-ink-soft">{s.text}</p>
          {s.link ? (
            <a href={s.link.href} className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-accent hover:opacity-80">
              {s.link.label} <span aria-hidden className="ml-1">→</span>
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
