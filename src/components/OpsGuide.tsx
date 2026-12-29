import { guide } from "@/content/guide";
import { NAV_ITEMS } from "@/content/nav";

/** One large button on every page. Opens the way through the site. Works without a script. */
export function OpsGuide() {
  return (
    <details className="group fixed bottom-4 right-4 z-40 flex flex-col-reverse items-end sm:bottom-6 sm:right-6">
      <summary className="ml-auto flex h-14 w-fit cursor-pointer list-none items-center gap-3 rounded-full bg-accent px-6 text-base font-medium text-paper-raised shadow-lg [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="h-2 w-2 rounded-full bg-paper-raised" />
        <span className="group-open:hidden">{guide.button}</span>
        <span className="hidden group-open:inline">Close</span>
      </summary>
      <div className="card card-raised absolute bottom-16 right-0 max-h-[70vh] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto p-5">
        <p className="text-lg font-semibold text-ink">{guide.title}</p>
        <ul className="mt-3">
          {guide.ways.map((w) => {
            const item = NAV_ITEMS.find((n) => n.id === w.page);
            return (
              <li key={w.page} className="border-t border-line">
                <a href={item?.href} className="flex min-h-12 items-center justify-between gap-4 py-2 text-sm text-ink hover:text-accent">
                  <span>{w.ask}</span>
                  <span className="shrink-0 text-ink-soft">{item?.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <a href={guide.contact.href} className="mt-3 flex min-h-11 items-center justify-center rounded-full bg-ink px-5 text-sm font-medium text-paper hover:opacity-90">
          {guide.contact.label}
        </a>
        <p className="mt-3 text-xs leading-relaxed text-ink-soft">{guide.note}</p>
      </div>
    </details>
  );
}
