import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Lock,
  X,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  MORE_BUILDS,
  ProjectItem,
  RoleLensId,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  activeLens: RoleLensId;
}

const BADGE_CLASSES: Record<ProjectItem['badgeTone'], string> = {
  emerald:
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300',
  amber:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300',
  sky: 'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300',
  violet:
    'border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300',
  navy: 'border-slate-300 bg-slate-100 text-[#0F172A] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200',
};

export function ProjectsSection({ activeLens }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showMoreBuilds, setShowMoreBuilds] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#475569] dark:text-sky-400">
            02 / Projects
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-3xl">
            Featured Engineering Builds
          </h2>
        </div>

        {/* Top 6 Featured Projects Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, idx) => {
            const matchesLens =
              activeLens === 'all' || project.lenses.includes(activeLens);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -3 }}
                className={`group flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all dark:bg-[#0F172A] ${
                  matchesLens
                    ? activeLens !== 'all'
                      ? 'border-[#0F172A]/45 shadow-sm ring-1 ring-[#0F172A]/10 dark:border-sky-400/50 dark:ring-sky-400/20'
                      : 'border-[#E2E8F0] shadow-xs hover:border-[#0F172A]/35 dark:border-slate-800 dark:hover:border-slate-600'
                    : 'border-[#E2E8F0]/60 opacity-50 hover:opacity-85 dark:border-slate-800/60'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${BADGE_CLASSES[project.badgeTone]}`}
                    >
                      {project.badge}
                    </span>
                    {matchesLens && activeLens !== 'all' && (
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0F172A] dark:text-sky-400">
                        Lens Match
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0F172A] dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0]/80 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E2E8F0] bg-[#F8F9FB] px-2 py-0.5 font-mono text-[11px] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] transition-colors hover:text-slate-600 dark:text-sky-400 dark:hover:text-sky-300"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live portal`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Portal</span>
                        </a>
                      )}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Repo</span>
                        </a>
                      ) : project.isPrivateRepo ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#475569] dark:text-slate-400">
                          <Lock className="h-3 w-3" />
                          <span>Private</span>
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Collapsible "More Builds" Row */}
        <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white dark:border-slate-800 dark:bg-[#0F172A]">
          <button
            type="button"
            onClick={() => setShowMoreBuilds((prev) => !prev)}
            aria-expanded={showMoreBuilds}
            className="flex w-full items-center justify-between px-5 py-4 text-left sm:px-6"
          >
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-[#0F172A] dark:text-sky-400" />
              <span className="text-sm font-bold text-[#0F172A] dark:text-white">
                More Builds
              </span>
              <span className="rounded-full border border-[#E2E8F0] bg-[#F8F9FB] px-2.5 py-0.5 font-mono text-[11px] text-[#475569] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {MORE_BUILDS.length} projects
              </span>
            </div>
            <ChevronDown
              className={`h-4 w-4 text-[#475569] transition-transform duration-200 dark:text-slate-400 ${
                showMoreBuilds ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {showMoreBuilds && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 gap-4 border-t border-[#E2E8F0] p-5 dark:border-slate-800 md:grid-cols-3 sm:p-6">
                  {MORE_BUILDS.map((build) => {
                    const matchesLens =
                      activeLens === 'all' || build.lenses.includes(activeLens);

                    return (
                      <div
                        key={build.id}
                        className={`flex flex-col justify-between rounded-xl border p-4 transition-opacity ${
                          matchesLens
                            ? 'border-[#E2E8F0] bg-[#F8F9FB] opacity-100 dark:border-slate-700/80 dark:bg-slate-900/60'
                            : 'border-[#E2E8F0]/60 bg-[#F8F9FB]/60 opacity-55 dark:border-slate-800 dark:bg-slate-900/30'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">
                              {build.title}
                            </h4>
                            <a
                              href={build.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${build.title} GitHub repository`}
                              className="text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                            >
                              <FolderGit2 className="h-4 w-4" />
                            </a>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                            {build.description}
                          </p>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {build.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-[10px] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Drawer / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-end bg-[#0F172A]/45 backdrop-blur-xs"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-[#E2E8F0] bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0B1120] sm:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-slate-800">
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${BADGE_CLASSES[selectedProject.badgeTone]}`}
                    >
                      {selectedProject.badge}
                    </span>
                    <h3
                      id="project-modal-title"
                      className="mt-2.5 text-xl font-bold text-[#0F172A] dark:text-white sm:text-2xl"
                    >
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close case study drawer"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] text-[#0F172A] hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-sky-400">
                      Problem
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#0F172A] dark:text-slate-200">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-sky-400">
                      Architecture &amp; Approach
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {selectedProject.architecture.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F172A] dark:bg-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-sky-400">
                      Key Outcomes
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {selectedProject.outcomes.map((outcome, idx) => (
                        <li
                          key={idx}
                          className="rounded-xl border border-[#E2E8F0] bg-[#F8F9FB] px-3.5 py-2.5 text-sm font-medium text-[#0F172A] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                        >
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-sky-400">
                      Tech Stack
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-5 dark:border-slate-800">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-400 dark:text-[#070B14] dark:hover:bg-sky-300"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Portal</span>
                  </a>
                )}

                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      selectedProject.liveUrl
                        ? 'border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                        : 'flex-1 bg-[#0F172A] text-white hover:bg-slate-800 dark:bg-sky-400 dark:text-[#070B14] dark:hover:bg-sky-300'
                    }`}
                  >
                    <Github className="h-4 w-4" />
                    <span>View on GitHub</span>
                  </a>
                ) : selectedProject.isPrivateRepo ? (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8F9FB] px-3.5 py-2.5 font-mono text-xs font-medium text-[#475569] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Private Repository</span>
                  </span>
                ) : null}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
