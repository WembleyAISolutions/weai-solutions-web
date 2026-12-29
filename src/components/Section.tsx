/** One numbered section of a page: small label, heading, optional text, then its content. */
export function Section({
  id,
  eyebrow,
  title,
  body,
  band = false,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  body?: string;
  band?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} className={"scroll-mt-16 border-b border-line" + (band ? " bg-band" : "")}>
      <div className="shell section">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="t-h2 mt-5 max-w-3xl text-balance text-ink">{title}</h2>
        {body ? <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">{body}</p> : null}
        {children}
      </div>
    </section>
  );
}
