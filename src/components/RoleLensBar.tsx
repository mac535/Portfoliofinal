import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { ROLE_LENSES, RoleLensId } from '../data/portfolioData';

interface RoleLensBarProps {
  activeLens: RoleLensId;
  onSelectLens: (lens: RoleLensId) => void;
}

export function RoleLensBar({ activeLens, onSelectLens }: RoleLensBarProps) {
  const activeOption = ROLE_LENSES.find((l) => l.id === activeLens) ?? ROLE_LENSES[0];

  return (
    <div className="sticky top-16 z-30 border-y border-[#E2E8F0] bg-[#F8F9FB]/90 py-3 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-[#070B14]/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#0F172A] dark:text-sky-400" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:text-slate-200">
            Recruiter Role Lens
          </span>
          <span className="hidden text-xs text-[#475569] dark:text-slate-400 xl:inline">
            — {activeOption.shortDesc}
          </span>
        </div>

        <div
          role="group"
          aria-label="Filter emphasis by recruiter role lens"
          className="flex flex-wrap items-center gap-1.5"
        >
          {ROLE_LENSES.map((lens) => {
            const isActive = lens.id === activeLens;
            return (
              <button
                key={lens.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectLens(lens.id)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'text-white dark:text-[#070B14]'
                    : 'border border-[#E2E8F0] bg-white text-[#475569] hover:border-slate-300 hover:text-[#0F172A] dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-role-lens"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#0F172A] dark:bg-sky-400"
                  />
                )}
                <span className="relative z-10">{lens.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
