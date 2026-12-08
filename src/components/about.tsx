import about from "@/content/about.json";
import profile from "@/content/profile.json";
import { PhotoStack } from "@/components/photo-stack";
import { Reveal } from "@/components/reveal";
import { Heading, Section } from "@/components/section";

/** Written like a note from me, not a bio. */
export function About() {
  return (
    <Section id="about">
      <div className="grid gap-14 md:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] md:gap-20">
        <Reveal>
          <Heading eyebrow={about.eyebrow} title={about.title} />
          <p className="font-hand mt-10 text-4xl text-accent">{about.letterHello}</p>
          <div className="mt-4 max-w-2xl space-y-5 font-serif text-[clamp(1.3rem,2vw,1.6rem)] leading-[1.4]">
            {about.letter.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="font-hand mt-6 text-3xl text-muted">Adib</p>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">{about.footnote}</p>
        </Reveal>

        <Reveal delay={150} className="mx-auto w-full max-w-xs self-start md:sticky md:top-28 md:max-w-none">
          <PhotoStack photos={profile.stack} />
        </Reveal>
      </div>
    </Section>
  );
}
