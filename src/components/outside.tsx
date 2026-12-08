import outside from "@/content/outside.json";
import { asset } from "@/lib/asset";
import { Reveal } from "@/components/reveal";
import { Heading, Section } from "@/components/section";

const tilt = ["-rotate-3", "rotate-2", "-rotate-1"];

export function Outside() {
  return (
    <Section id="outside">
      <Heading eyebrow={outside.eyebrow} title={outside.title} />

      <Reveal className="mt-14 grid gap-8 sm:grid-cols-3">
        {outside.photos.map((p, i) => (
          <figure
            key={p.src}
            className={`${tilt[i % 3]} rounded-md bg-surface p-3 pb-0 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.55)] ring-1 ring-line/10 transition-transform duration-500 ease-out hover:z-10 hover:rotate-0 hover:scale-[1.03]`}
          >
            <div className="aspect-[8/7] overflow-hidden rounded-sm">
              <img src={asset(p.src)} alt={p.alt} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <figcaption className="font-hand py-3 text-center text-2xl text-muted">{p.caption}</figcaption>
          </figure>
        ))}
      </Reveal>
      <p className="font-hand mt-6 text-center text-2xl text-accent">{outside.note}</p>

      <ul className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {outside.hobbies.map((h, i) => (
          <Reveal as="li" key={h.name} delay={i * 80}>
            <h3 className="font-serif text-2xl">{h.name}</h3>
            <p className="mt-2 leading-relaxed text-muted">{h.text}</p>
            {h.link && (
              <a href={h.link.href} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block">
                {h.link.label}
              </a>
            )}
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-16 rounded-2xl bg-surface/70 p-6 ring-1 ring-line/10 md:p-8">
        <p className="font-hand -rotate-1 text-3xl text-accent">{outside.repertoire.label}</p>
        <p className="mt-3 max-w-2xl font-serif text-[clamp(1.3rem,2vw,1.6rem)] leading-snug">{outside.repertoire.style}</p>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {outside.repertoire.lines.map((l) => (
            <div key={l.when} className="border-t border-line/15 pt-4">
              <dt className="eyebrow">{l.when}</dt>
              <dd className="mt-2 leading-relaxed">{l.what}</dd>
            </div>
          ))}
        </dl>
        <a href={outside.repertoire.link.href} target="_blank" rel="noopener noreferrer" className="link mt-6 inline-block font-medium">
          {outside.repertoire.link.label}
        </a>
      </Reveal>
    </Section>
  );
}
