import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, ChevronDown, Cpu, MapPin } from 'lucide-react';
import { EXPERIENCES, RoleLensId } from '../data/portfolioData';

interface ExperienceTimelineProps {
  activeLens: RoleLensId;
}

export function ExperienceTimeline({ activeLens }: ExperienceTimelineProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    curiefy: true,
    rextech: false,
    horizon: false,
    keltron: false,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#475569] dark:text-sky-400">
            01 / Experience
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-3xl">
            Industry Internships &amp; Production Delivery
          </h2>
        </div>

        <div className="relative space-y-4 before:absolute before:top-4 before:bottom-4 before:left-[19px] before:hidden before:w-px before:bg-[#E2E8F0] dark:before:bg-slate-800 md:before:block">
          {EXPERIENCES.map((exp, index) => {
            const isExpanded = !!expandedIds[exp.id];
            const matchesLens = activeLens === 'all' || exp.lenses.includes(activeLens);

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`relative md:pl-12 transition-opacity duration-200 ${
                  matchesLens ? 'opacity-100' : 'opacity-55 hover:opacity-90'
                }`}
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-[13px] hidden h-3.5 w-3.5 rounded-full border-2 md:block ${
                    matchesLens && activeLens !== 'all'
                      ? 'border-[#0F172A] bg-[#0F172A] ring-4 ring-[#0F172A]/10 dark:border-sky-400 dark:bg-sky-400 dark:ring-sky-400/20'
                      : exp.status
                        ? 'border-emerald-500 bg-emerald-500 ring-4 ring-emerald-500/15'
                        : 'border-[#0F172A]/40 bg-white dark:border-slate-600 dark:bg-[#0F172A]'
                  }`}
                />

                <div
                  className={`rounded-2xl border bg-white transition-all dark:bg-[#0F172A] ${
                    matchesLens && activeLens !== 'all'
                      ? 'border-[#0F172A]/45 shadow-sm ring-1 ring-[#0F172A]/10 dark:border-sky-400/50 dark:ring-sky-400/20'
                      : 'border-[#E2E8F0] shadow-xs hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(exp.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full flex-col gap-3 p-5 text-left sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                            {exp.role}
                          </h3>
                          <span className="text-[#475569] dark:text-slate-500">|</span>
                          <span className="inline-flex items-center gap-1.5 text-base font-semibold text-[#0F172A]/85 dark:text-sky-300">
                            <Briefcase className="h-4 w-4 shrink-0" />
                            {exp.organization}
                          </span>
                          {exp.status && (
                            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                              {exp.status}
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono text-xs text-[#475569] dark:text-slate-400">
                          <span>{exp.period}</span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="hidden flex-wrap gap-1.5 sm:flex">
                          {exp.roleTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-[#E2E8F0] bg-[#F8F9FB] px-2 py-0.5 font-mono text-[11px] font-medium text-[#475569] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                      {exp.summary}
                    </p>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#E2E8F0] px-5 pt-4 pb-6 dark:border-slate-800 sm:px-6">
                          <ul className="space-y-2.5">
                            {exp.bullets.map((bullet, bIdx) => {
                              const bulletMatch =
                                activeLens === 'all' || bullet.lenses.includes(activeLens);

                              return (
                                <li
                                  key={bIdx}
                                  className={`flex items-start gap-2.5 text-sm leading-relaxed transition-opacity ${
                                    bulletMatch
                                      ? 'font-medium text-[#0F172A] dark:text-slate-100'
                                      : 'text-[#475569]/75 dark:text-slate-400/75'
                                  }`}
                                >
                                  <span
                                    className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                      bulletMatch && activeLens !== 'all'
                                        ? 'bg-[#0F172A] ring-2 ring-[#0F172A]/20 dark:bg-sky-400 dark:ring-sky-400/25'
                                        : 'bg-[#475569]/60 dark:bg-slate-500'
                                    }`}
                                  />
                                  <span>{bullet.text}</span>
                                </li>
                              );
                            })}
                          </ul>

                          {/* Technical Architecture Notes */}
                          <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8F9FB] p-4 dark:border-slate-800 dark:bg-slate-900/70">
                            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F172A] dark:text-sky-300">
                              <Cpu className="h-3.5 w-3.5" />
                              <span>Technical Architecture Notes</span>
                            </div>
                            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                              {exp.architectureNotes.map((note, nIdx) => (
                                <li key={nIdx} className="flex items-start gap-2">
                                  <span className="font-mono text-[#0F172A]/60 dark:text-sky-400/70">
                                    →
                                  </span>
                                  <span>{note}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Tech Stack Pills */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {exp.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
