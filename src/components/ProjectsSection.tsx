import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { RESUME_DATA, type ProjectItem, type ProjectStatus } from '../data/resume';
import { ProjectLogo, ProjectPreview } from './ProjectMedia';
import { GitHubIcon } from './BrandIcons';
import ProjectModal from './ProjectModal';
import TiltCard from './TiltCard';

type ProjectFilter = 'All' | ProjectStatus;
const PROJECT_FILTERS: ProjectFilter[] = ['All', 'Deployed', 'In Progress', 'Planned'];

interface StackingProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  onSelect: (project: ProjectItem) => void;
}

function StackingProjectCard({ project, index, total, onSelect }: StackingProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // Slight zoom-in on approach and subtle recede as the next card stacks over it
  const scale = useTransform(scrollYProgress, [0, 0.35, 0.85, 1], [0.94, 1, 1, index < total - 1 ? 0.94 : 1]);
  const topOffset = 88 + index * 20;

  return (
    <div
      ref={cardRef}
      style={{ top: `${topOffset}px` }}
      className="sticky mb-12 last:mb-0"
    >
      <motion.article
        style={prefersReduced ? undefined : { scale }}
        className="origin-top"
      >
        <TiltCard className="group overflow-hidden rounded-3xl bg-[#FFFFFF] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Curtain-revealed screenshot, or the illustration when none exists */}
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => onSelect(project)}
                aria-label={`Open details for ${project.title}`}
                className="block w-full text-left focus-visible:rounded-xl"
              >
                {/* The unclipped wrapper is what gets observed: a fully clipped element never counts as in view. */}
                <motion.div
                  initial={prefersReduced ? false : 'hidden'}
                  whileInView="shown"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <motion.div
                    variants={{
                      hidden: { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.04 },
                      shown: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
                    }}
                    transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden rounded-xl"
                  >
                    <ProjectPreview project={project} />
                  </motion.div>
                </motion.div>
              </button>
            </div>

            {/* Project details */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-[#567C8D]">
                  <span className="font-mono font-semibold tabular-nums">{project.index} / {String(total).padStart(2, '0')}</span>
                  <span
                    className={
                      project.status === 'Deployed'
                        ? 'font-semibold text-[#2F4156]'
                        : 'font-medium text-[#567C8D]'
                    }
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 flex items-center gap-3 font-display text-3xl font-bold tracking-tight text-[#2F4156]">
                  <ProjectLogo src={project.logo} />
                  <button
                    type="button"
                    onClick={() => onSelect(project)}
                    className="text-left transition-colors hover:text-[#567C8D]"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#567C8D]">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-[15px] leading-relaxed text-[#435B6B]">
                  {project.summary}
                </p>

                <p className="mt-5 text-xs font-medium text-[#567C8D]">
                  {project.stack.join(' · ')}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#C8D9E6] pt-5">
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  className="btn-shine inline-flex items-center rounded-lg bg-[#2F4156] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#567C8D]"
                >
                  Read Details
                </button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#567C8D] whitespace-nowrap shrink-0 transition-colors hover:text-[#2F4156]"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#567C8D] whitespace-nowrap shrink-0 transition-colors hover:text-[#2F4156]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </TiltCard>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? RESUME_DATA.projects
      : RESUME_DATA.projects.filter((project) => project.status === activeFilter);

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#567C8D]">Selected Projects</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#2F4156] sm:text-[36px]">
              Pinned Project Showcase
            </h2>
            <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[#435B6B]">
              Scroll through each project as cards zoom and stack into view. Click any project to inspect its full details.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#C8D9E6] bg-[#FFFFFF]/90 p-1 shadow-sm backdrop-blur-sm"
          >
            {PROJECT_FILTERS.map((filter) => {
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
                      layoutId="projects-filter-indicator"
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

        {/* Sticky stacking showcase */}
        <div className="mt-14 pb-6">
          {filteredProjects.map((project, idx) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={filteredProjects.length}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
