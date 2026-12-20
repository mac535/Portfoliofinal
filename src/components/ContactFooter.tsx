import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  onCopy: (value: string, label: string) => void;
}

export function ContactFooter({ onCopy }: ContactFooterProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (value: string, label: string, field: 'email' | 'phone') => {
    onCopy(value, label);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#E2E8F0] bg-white pt-14 pb-10 dark:border-slate-800 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8F9FB] p-6 dark:border-slate-800 dark:bg-[#0F172A] sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#475569] dark:text-sky-400">
                05 / Placement Contact
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-3xl">
                Ready for 2027 Campus Placements &amp; Engineering Roles
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Open to Software Engineering, Full-Stack Development, Application
                Implementation / Support, and Data &amp; Systems Engineering roles.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumePath}
                download="Maria_Alex_Chakola_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.98] dark:bg-sky-400 dark:text-[#070B14] dark:hover:bg-sky-300"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-6 dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-4">
            {/* Email Copy */}
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, 'Email', 'email')}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left transition-colors hover:border-[#0F172A]/40 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-400/50"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#0F172A] dark:text-sky-400" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#475569] dark:text-slate-400">
                    Email
                  </p>
                  <p className="truncate text-xs font-semibold text-[#0F172A] dark:text-white">
                    {PROFILE.email}
                  </p>
                </div>
              </div>
              {copiedField === 'email' ? (
                <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0 text-[#475569] dark:text-slate-400" />
              )}
            </button>

            {/* Phone Copy */}
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, 'Phone number', 'phone')}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left transition-colors hover:border-[#0F172A]/40 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-400/50"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#0F172A] dark:text-sky-400" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#475569] dark:text-slate-400">
                    Phone
                  </p>
                  <p className="truncate font-mono text-xs font-semibold text-[#0F172A] dark:text-white">
                    {PROFILE.phone}
                  </p>
                </div>
              </div>
              {copiedField === 'phone' ? (
                <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0 text-[#475569] dark:text-slate-400" />
              )}
            </button>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-colors hover:border-[#0F172A]/40 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-400/50"
            >
              <Linkedin className="h-4 w-4 shrink-0 text-[#0F172A] dark:text-sky-400" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#475569] dark:text-slate-400">
                  LinkedIn
                </p>
                <p className="truncate text-xs font-semibold text-[#0F172A] dark:text-white">
                  maria-alex-chakola
                </p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-colors hover:border-[#0F172A]/40 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-400/50"
            >
              <Github className="h-4 w-4 shrink-0 text-[#0F172A] dark:text-sky-400" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#475569] dark:text-slate-400">
                  GitHub
                </p>
                <p className="truncate font-mono text-xs font-semibold text-[#0F172A] dark:text-white">
                  github.com/mac535
                </p>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-[#475569] dark:text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}.
          </p>
          <p className="font-mono text-[11px]">
            CUSAT • Kochi / Thrissur, Kerala
          </p>
        </div>
      </div>
    </footer>
  );
}
