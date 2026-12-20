import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { HERO_METRICS, PROFILE, RoleLensId } from '../data/portfolioData';

interface HeroBentoProps {
  activeLens: RoleLensId;
  onCopy: (value: string, label: string) => void;
}

export function HeroBento({ activeLens, onCopy }: HeroBentoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    onCopy(PROFILE.email, 'Email');
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="about" className="relative pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Main Left Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F172A] sm:p-8 lg:col-span-8"
          >
            <div>
              {/* Status & Location Row */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Placement Ready • Class of 2027
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F8F9FB] px-3 py-1 font-mono text-[11px] text-[#475569] dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                  <MapPin className="h-3 w-3" />
                  {PROFILE.location}
                </span>
              </div>

              {/* Name & Role Subtitle */}
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {PROFILE.name}
              </h1>
              <p className="mt-2.5 text-base font-semibold text-[#0F172A]/85 dark:text-sky-300 sm:text-lg">
                {PROFILE.roleSubtitle}
              </p>

              {/* Concise Placement-Ready Intro */}
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-slate-300 sm:text-[15px]">
                {PROFILE.intro}
              </p>
            </div>

            {/* Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.98] dark:bg-sky-400 dark:text-[#070B14] dark:hover:bg-sky-300"
              >
                <span>View Featured Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8F9FB] px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-slate-100 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 text-[#475569] dark:text-slate-400" />
                )}
                <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
              </button>

              <div className="ml-auto flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#0F172A] hover:text-[#0F172A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#0F172A] hover:text-[#0F172A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Top Card: Portrait / Monogram Fallback */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0F172A] lg:col-span-4"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8F9FB] dark:border-slate-700/80 dark:bg-slate-900 lg:aspect-auto lg:h-56">
              {!imgFailed ? (
                <img
                  src={PROFILE.photoPath}
                  alt="Maria Alex Chakola portrait"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="editorial-grid-bg flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#0F172A]/15 bg-[#0F172A] font-mono text-2xl font-bold tracking-widest text-white shadow-md dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-300">
                    {PROFILE.monogram}
                  </div>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-[#475569] dark:text-slate-400">
                    {PROFILE.name}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-medium text-[#475569] dark:text-slate-300">
                <GraduationCap className="h-4 w-4 text-[#0F172A] dark:text-sky-400" />
                <span>{PROFILE.graduation}</span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-sky-300">
                <Sparkles className="h-3 w-3" />
                SWE / Full-Stack
              </span>
            </div>
          </motion.div>

          {/* Bottom Row: 4 Metric Tiles */}
          {HERO_METRICS.map((metric, idx) => {
            const isHighlighted =
              activeLens === 'all' || metric.lenses.includes(activeLens);

            return (
              <motion.div
                key={metric.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.12 + idx * 0.05 }}
                whileHover={{ y: -3 }}
                className={`group rounded-2xl border bg-white p-5 transition-all dark:bg-[#0F172A] sm:col-span-6 lg:col-span-3 ${
                  isHighlighted
                    ? 'border-[#E2E8F0] shadow-xs hover:border-[#0F172A]/40 dark:border-slate-800 dark:hover:border-sky-400/50'
                    : 'border-[#E2E8F0]/60 opacity-60 dark:border-slate-800/60'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                    {metric.value}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#0F172A]/20 transition-colors group-hover:bg-[#0F172A] dark:bg-sky-400/30 dark:group-hover:bg-sky-400" />
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                  {metric.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
