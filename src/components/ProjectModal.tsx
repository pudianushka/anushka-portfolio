import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/resume';
import { GitHubIcon } from './BrandIcons';
import { ProjectGallery, ProjectLogo } from './ProjectMedia';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2F4156]/55 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            layoutId={`project-card-${project.id}`}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#C8D9E6] bg-[#FFFFFF] p-6 shadow-[0_24px_60px_-20px_rgba(47,65,86,0.45)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs tabular-nums text-[#567C8D]">
                  {project.index} ·{' '}
                  <span className={project.status === 'Deployed' ? 'font-semibold text-[#2F4156]' : 'text-[#567C8D]'}>
                    {project.status}
                  </span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-[#2F4156] sm:text-3xl"
                >
                  <ProjectLogo src={project.logo} />
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#567C8D]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#C8D9E6] bg-[#F5EFEB] text-[#2F4156] transition-colors hover:border-[#2F4156] hover:bg-[#2F4156] hover:text-[#FFFFFF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6">
              <ProjectGallery key={project.id} project={project} />
            </div>

            <div className="mt-7 border-t border-[#C8D9E6] pt-6">
              <h4 className="font-display text-base font-semibold text-[#2F4156]">
                Overview & Scope
              </h4>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-[15px] leading-relaxed text-[#435B6B]"
                  >
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#567C8D]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#C8D9E6] pt-6">
              <p className="text-xs text-[#567C8D]">
                {project.stack.join(' · ')}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D9E6] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#2F4156] whitespace-nowrap shrink-0 transition-colors hover:border-[#567C8D] hover:text-[#567C8D]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                )}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine inline-flex items-center gap-1.5 rounded-lg bg-[#2F4156] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#567C8D]"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs font-medium text-[#567C8D]">
                    Status: {project.status}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
