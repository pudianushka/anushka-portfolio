import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Code2, Cpu, Database, Layout, Server, Wrench } from 'lucide-react';
import { RESUME_DATA, type SkillGroup } from '../data/resume';

type FilterValue = 'all' | SkillGroup['filterKey'];

const SKILL_FILTERS: { id: FilterValue; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'data-tools', label: 'Data & Tools' },
  { id: 'learning', label: 'Learning' },
];

const GROUP_ICONS: Record<string, typeof Code2> = {
  'programming-languages': Code2,
  frontend: Layout,
  'backend-apis': Server,
  databases: Database,
  tools: Wrench,
  'currently-learning': Cpu,
};

// Different assembly entry directions per tile
const ASSEMBLY_VECTORS = [
  { x: -64, y: -24, rotate: -6 },
  { x: 0, y: -56, rotate: 4 },
  { x: 64, y: -24, rotate: 6 },
  { x: -64, y: 36, rotate: 5 },
  { x: 0, y: 56, rotate: -4 },
  { x: 64, y: 36, rotate: -5 },
];

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const visibleGroups =
    activeFilter === 'all'
      ? RESUME_DATA.skills
      : RESUME_DATA.skills.filter((group) => group.filterKey === activeFilter);

  return (
    <section
      id="skills"
      className="relative py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#567C8D]">Technical Skills</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#2F4156] sm:text-[36px]">
              Stack & Capabilities
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#435B6B]">
              Hover or tap any tile to flip it and view the tools and technologies in each group.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#C8D9E6] bg-[#FFFFFF]/90 p-1 shadow-sm backdrop-blur-sm"
          >
            {SKILL_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setFlippedId(null);
                  }}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive ? 'text-[#FFFFFF] font-semibold' : 'text-[#435B6B] hover:text-[#2F4156]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-indicator"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#2F4156] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated tiles assembling from different directions, floating gently, flipping on hover/tap */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleGroups.map((group, idx) => {
              const Icon = GROUP_ICONS[group.id] ?? Code2;
              const vec = ASSEMBLY_VECTORS[idx % ASSEMBLY_VECTORS.length];
              const isFlipped = flippedId === group.id;

              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0.15, x: vec.x, y: vec.y, rotate: vec.rotate }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.58, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="h-[205px]"
                >
                  <div
                    style={{ animationDelay: `${idx * 0.4}s` }}
                    className="float-skill h-full"
                  >
                    <button
                      type="button"
                      data-flipped={isFlipped ? 'true' : 'false'}
                      onClick={() => setFlippedId(isFlipped ? null : group.id)}
                      aria-label={`${group.category}: ${group.items.join(', ')}. Activate to flip card.`}
                      className="flip-scene block h-full w-full text-left focus-visible:rounded-2xl"
                    >
                      <div className="flip-card">
                        {/* Front face */}
                        <div className="flip-face flex flex-col justify-between rounded-2xl border border-[#C8D9E6] bg-[#FFFFFF]/92 p-6 shadow-[0_14px_34px_-22px_rgba(47,65,86,0.22)] backdrop-blur-sm">
                          <div className="flex items-start justify-between gap-3">
                            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#C8D9E6] bg-[#F5EFEB] text-[#567C8D]">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="font-mono text-xs tabular-nums text-[#567C8D]">
                              {group.items.length} {group.items.length === 1 ? 'skill' : 'skills'}
                            </span>
                          </div>

                          <div>
                            <h3 className="font-display text-xl font-semibold text-[#2F4156]">
                              {group.category}
                            </h3>
                            <p className="mt-1.5 truncate text-sm text-[#435B6B]">
                              {group.items.join(' · ')}
                            </p>
                          </div>
                        </div>

                        {/* Back face (revealed on hover/tap flip) */}
                        <div
                          className={`flip-face flip-back flex flex-col justify-between rounded-2xl border p-6 shadow-[0_18px_40px_-18px_rgba(47,65,86,0.34)] ${
                            group.filterKey === 'learning'
                              ? 'border-[#567C8D] bg-[#567C8D] text-[#FFFFFF]'
                              : 'border-[#2F4156] bg-[#2F4156] text-[#FFFFFF]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-display text-base font-semibold">
                              {group.category}
                            </p>
                            <Icon className="h-4 w-4 opacity-80" aria-hidden="true" />
                          </div>

                          <div className="flex flex-wrap gap-x-2.5 gap-y-1.5 text-[15px] font-medium">
                            {group.items.map((item, i) => (
                              <span key={item} className="inline-flex items-baseline gap-2.5">
                                <span>{item}</span>
                                {i < group.items.length - 1 && (
                                  <span aria-hidden="true" className="text-[#C8D9E6]/70">
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>

                          <p className="text-xs leading-relaxed text-[#C8D9E6]">
                            {group.note ?? 'Applied in coursework and full-stack projects.'}
                          </p>
                        </div>
                      </div>
                    </button>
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
