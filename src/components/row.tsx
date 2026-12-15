/** One labelled band of the page: a small label on the left, content on the right.
 *  On phones the label sits above the content. */
export function Row({ id, label, children }: { id?: string; label: string; children: React.ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-4 gap-3 border-t border-line/15 py-7 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-0">
      <h2 className="label md:pt-[5px]">{label}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** The centred column every page sits in. */
export function Page({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-page px-5">{children}</div>;
}
