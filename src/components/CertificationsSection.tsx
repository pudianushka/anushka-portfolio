import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Award, Briefcase, Trophy } from 'lucide-react';
import { RESUME_DATA, type CredentialCategory } from '../data/resume';

type CredentialFilter = 'All' | CredentialCategory;

const CREDENTIAL_FILTERS: CredentialFilter[] = [
  'All',
  'Certification',
  'Job Simulation',
  'Hackathon',
];

const CATEGORY_ICON: Record<CredentialCategory, typeof Award> = {
  Certification: Award,
  'Job Simulation': Briefcase,
  Hackathon: Trophy,
};

export default function CertificationsSection() {
  const [activeFilter, setActiveFilter] = useState<CredentialFilter>('All');
  const prefersReduced = useReducedMotion();

  const visibleItems =
    activeFilter === 'All'
      ? RESUME_DATA.credentials
      : RESUME_DATA.credentials.filter((item) => item.category === activeFilter);

  return (
    <section
      id="credentials"
      className="relative py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#567C8D]">Credentials</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#2F4156] sm:text-[36px]">
              Certifications & Accomplishments
            </h2>
            <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[#435B6B]">
              Verified coursework certificates, industry job simulations, and national hackathon participation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter certifications and accomplishments"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#C8D9E6] bg-[#FFFFFF]/90 p-1 shadow-sm backdrop-blur-sm"
          >
            {CREDENTIAL_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive ? 'text-[#FFFFFF] font-semibold' : 'text-[#435B6B] hover:text-[#2F4156]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="credentials-filter-indicator"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#2F4156] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards that fan out and flip into view */}
        <div
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: '1000px' }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleItems.map((item, idx) => {
              const Icon = CATEGORY_ICON[item.category];
              const fanAngle = (idx % 3 - 1) * 5; // -5deg, 0deg, +5deg

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0.15, y: 26, rotate: fanAngle, rotateX: 28, scale: 0.96 }
                  }
                  whileInView={{ opacity: 1, y: 0, rotate: 0, rotateX: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.55,
                    delay: (idx % 3) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={prefersReduced ? undefined : { y: -5 }}
                  className="group flex flex-col justify-between rounded-2xl border border-[#C8D9E6] bg-[#FFFFFF]/92 p-5 shadow-[0_12px_28px_-20px_rgba(47,65,86,0.22)] backdrop-blur-sm transition-colors duration-200 hover:border-[#567C8D] hover:shadow-[0_18px_36px_-18px_rgba(86,124,141,0.3)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5EFEB] text-[#567C8D] transition-colors group-hover:bg-[#2F4156] group-hover:text-[#FFFFFF]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#567C8D]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[17px] font-semibold leading-snug text-[#2F4156]">
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-[#567C8D]"
                        >
                          {item.title}
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#435B6B]">
                      {item.issuer} · {item.category}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-end border-t border-[#C8D9E6]/60 pt-3">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#567C8D] whitespace-nowrap shrink-0 transition-colors hover:text-[#2F4156]"
                      >
                        Verify Credential
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#435B6B]/70">Listed on Resume</span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
