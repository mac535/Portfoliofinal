import { useState } from 'react';
import { motion } from 'framer-motion';
import { RoleLensId, SKILL_CATEGORIES } from '../data/portfolioData';

interface SkillsMatrixProps {
  activeLens: RoleLensId;
}

export function SkillsMatrix({ activeLens }: SkillsMatrixProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#475569] dark:text-sky-400">
              03 / Technical Capabilities
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-3xl">
              Skills &amp; Engineering Matrix
            </h2>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#0F172A] text-white dark:bg-sky-400 dark:text-[#070B14]'
                  : 'border border-[#E2E8F0] bg-white text-[#475569] hover:text-[#0F172A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              All Groups
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#0F172A] text-white dark:bg-sky-400 dark:text-[#070B14]'
                    : 'border border-[#E2E8F0] bg-white text-[#475569] hover:text-[#0F172A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0F172A] sm:p-6"
            >
              <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                {category.title}
              </h3>
              <p className="mt-1 text-xs text-[#475569] dark:text-slate-400">
                {category.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  const isMatch =
                    activeLens === 'all' || skill.lenses.includes(activeLens);

                  return (
                    <span
                      key={skill.name}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-all ${
                        isMatch
                          ? activeLens !== 'all'
                            ? 'border-[#0F172A] bg-[#0F172A] font-semibold text-white shadow-xs dark:border-sky-400 dark:bg-sky-400/20 dark:text-sky-200'
                            : 'border-[#E2E8F0] bg-[#F8F9FB] font-medium text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200'
                          : 'border-[#E2E8F0]/60 bg-[#F8F9FB]/50 text-[#475569]/55 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500'
                      }`}
                    >
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
