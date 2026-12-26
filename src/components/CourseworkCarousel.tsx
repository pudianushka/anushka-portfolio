import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Database,
  GitBranch,
  Globe,
  HardDrive,
  Network,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

const COURSE_ICONS: Record<string, typeof Database> = {
  'Database Management Systems': Database,
  'Operating Systems': HardDrive,
  'Artificial Intelligence': BrainCircuit,
  'Computer Networks': Network,
  'Web Development': Globe,
  'Software Engineering': GitBranch,
};

const COURSE_NOTES: Record<string, string> = {
  'Database Management Systems': 'Relational schema design, normalization, indexing, and SQL querying.',
  'Operating Systems': 'Process scheduling, memory management, concurrency, and file systems.',
  'Artificial Intelligence': 'Problem solving, search fundamentals, and modern intelligent systems.',
  'Computer Networks': 'Layered network protocols, routing, TCP/IP, and web communication.',
  'Web Development': 'Responsive frontend engineering, REST APIs, and browser fundamentals.',
  'Software Engineering': 'System lifecycle, architecture patterns, testing, and maintainable design.',
};

export default function CourseworkCarousel() {
  const courses = RESUME_DATA.coursework;
  const count = courses.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || paused) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [count, paused, prefersReduced]);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % count);

  const angleStep = 360 / count;

  return (
    <section
      id="coursework"
      className="relative bg-[#F5EFEB]/72 py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#567C8D]">Relevant Coursework</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#2F4156] sm:text-[36px]">
              Core Subjects
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous subject"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8D9E6] bg-[#FFFFFF] text-[#2F4156] shadow-sm transition-colors hover:border-[#567C8D] hover:bg-[#2F4156] hover:text-[#FFFFFF]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next subject"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8D9E6] bg-[#FFFFFF] text-[#2F4156] shadow-sm transition-colors hover:border-[#567C8D] hover:bg-[#2F4156] hover:text-[#FFFFFF]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop / Tablet Rotating 3D Carousel */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mt-14 hidden h-[280px] w-full items-center justify-center sm:flex"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            animate={{ rotateY: -activeIndex * angleStep }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 }
            }
            className="relative h-[220px] w-[260px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {courses.map((course, idx) => {
              const Icon = COURSE_ICONS[course] ?? Database;
              const isFront = idx === activeIndex;
              const angle = idx * angleStep;

              return (
                <button
                  key={course}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Focus ${course}`}
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(295px)`,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 ${
                    isFront
                      ? 'border-[#567C8D] bg-[#FFFFFF] shadow-[0_22px_44px_-18px_rgba(47,65,86,0.3)]'
                      : 'border-[#C8D9E6] bg-[#FFFFFF]/88 shadow-md opacity-90 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                        isFront
                          ? 'bg-[#2F4156] text-[#FFFFFF]'
                          : 'bg-[#F5EFEB] text-[#567C8D]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#567C8D]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-[#2F4156]">
                      {course}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#435B6B]">
                      {COURSE_NOTES[course]}
                    </p>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Mobile clean single-card carousel with smooth fade/slide */}
        <div className="mt-10 sm:hidden">
          {courses.map((course, idx) => {
            if (idx !== activeIndex) return null;
            const Icon = COURSE_ICONS[course] ?? Database;
            return (
              <motion.div
                key={course}
                initial={prefersReduced ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex min-h-[200px] flex-col justify-between rounded-2xl border border-[#567C8D] bg-[#FFFFFF] p-6 shadow-md"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2F4156] text-[#FFFFFF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#567C8D]">
                    {String(idx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#2F4156]">
                    {course}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#435B6B]">
                    {COURSE_NOTES[course]}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Pagination dot indicators */}
        <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Coursework slides">
          {courses.map((course, idx) => (
            <button
              key={course}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View ${course}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-7 bg-[#2F4156]'
                  : 'w-2 bg-[#C8D9E6] hover:bg-[#567C8D]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
