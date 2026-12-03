import { BadgeCheck, FileText, MapPin } from "lucide-react";
import { publications } from "../data/projects";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Publications() {
  return (
    <section id="publications" className="relative border-t border-line/60 bg-base-2/40">
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-[1360px] px-5 py-24 sm:px-8">
        <SectionHeading index="04" kicker="RESEARCH" title="Publications">
          Research from the bench — accepted for presentation and publication.
        </SectionHeading>

        <div className="grid gap-6">
          {publications.map((pub) => (
            <Reveal key={pub.paperId}>
              <article className="hud-corner rounded-xl border border-line-bright bg-surface/80 p-6 transition-all hover:border-violet/50 hover:shadow-glow-violet sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded border border-violet/40 bg-violet/10 px-2.5 py-1 font-mono text-[10px] tracking-widest text-violet-soft">
                    <FileText size={12} /> CO-AUTHORED
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-success">
                    <span className="pulse-dot size-1.5 rounded-full bg-success" /> {pub.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                  {pub.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-ink-dim">{pub.description}</p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line/70 pt-4 font-mono text-[13px] tracking-wider text-ink-dim">
                  <span className="inline-flex items-center gap-1.5">
                    <BadgeCheck size={14} className="text-cyan" /> {pub.venue}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} className="text-violet-soft" /> {pub.location}
                  </span>
                  <span className="text-ink-faint">
                    PAPER ID · <span className="text-ink font-semibold">{pub.paperId}</span>
                  </span>
                </div>

              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
