import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, Users } from 'lucide-react';
import {
  CAMPUS_ROLES,
  CERTIFICATIONS_AND_HONORS,
  EDUCATION,
} from '../data/portfolioData';

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#475569] dark:text-sky-400">
            04 / Credentials &amp; Leadership
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-3xl">
            Education, Certifications &amp; Campus Roles
          </h2>
        </div>

        {/* Education */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F172A]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8F9FB] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-sky-400">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-xs font-medium text-[#475569] dark:text-slate-300">
                      {edu.institution}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300">
                  {edu.score}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 font-mono text-xs text-[#475569] dark:text-slate-400">
                <span>{edu.period}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                {edu.highlight}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Certifications & Honors + Campus Leadership */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Certifications & Honors */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F172A] lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <Award className="h-4 w-4 text-[#0F172A] dark:text-sky-400" />
              <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                Certifications &amp; Honors
              </h3>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CERTIFICATIONS_AND_HONORS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8F9FB] p-3.5 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#475569] dark:text-sky-400">
                      {item.category}
                    </span>
                    <BookOpen className="h-3.5 w-3.5 text-[#475569]/70 dark:text-slate-500" />
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#0F172A] dark:text-white">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#475569] dark:text-slate-300">
                    {item.issuer}
                  </p>
                  {item.detail && (
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#475569] dark:text-slate-400">
                      {item.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Campus Leadership Roles */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F172A] lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <Users className="h-4 w-4 text-[#0F172A] dark:text-sky-400" />
              <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                Campus Leadership &amp; Community
              </h3>
            </div>

            <div className="mt-4 space-y-3">
              {CAMPUS_ROLES.map((role) => (
                <div
                  key={role.id}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8F9FB] p-4 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">
                      {role.role}
                    </h4>
                    <span className="font-mono text-xs font-semibold text-[#0F172A]/80 dark:text-sky-300">
                      {role.organization}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                    {role.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
