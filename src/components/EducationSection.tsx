import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

gsap.registerPlugin(ScrollTrigger);

export default function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.edu-heading', {
        x: -20,
        opacity: 0.2,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.edu-item', {
        y: 18,
        opacity: 0.2,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.edu-timeline-track',
          start: 'top 82%',
          once: true,
        },
      });

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.edu-timeline-track',
              start: 'top 82%',
              end: 'bottom 64%',
              scrub: 0.35,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { education } = RESUME_DATA;

  const milestones = [
    {
      period: education.period,
      title: education.institution,
      subtitle: `${education.degree} · ${education.location}`,
      detail: 'Building strong foundations across software engineering, databases, networking, and full-stack web architecture.',
    },
    {
      period: 'Current Stage',
      title: education.semester,
      subtitle: 'Active Undergraduate Term',
      detail: 'Developing full-stack academic platforms with Java 21, Spring Boot, React.js, and MySQL while exploring AI, LLMs, and RAG.',
    },
    {
      period: education.cgpaNote,
      title: `Current CGPA: ${education.cgpa}`,
      subtitle: 'Academic Standing',
      detail: 'Consistent performance across core Information Technology theory and practical lab courses.',
    },
  ];

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative bg-[#F5EFEB]/72 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="edu-heading flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium text-[#567C8D]">Education</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#2F4156] sm:text-[36px]">
              Academic Timeline
            </h2>
          </div>
          <span className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C8D9E6] bg-[#FFFFFF] text-[#567C8D] shadow-sm">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        <div className="edu-timeline-track relative mt-12 pl-8 sm:pl-12">
          {/* Background guide rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-[7px] top-3 w-[2px] rounded-full bg-[#C8D9E6] sm:left-[11px]"
          />
          {/* Self-drawing scroll-scrubbed line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-3 left-[7px] top-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#2F4156] to-[#567C8D] sm:left-[11px]"
          />

          <div className="space-y-8">
            {milestones.map((item) => (
              <div
                key={item.title}
                className="edu-item relative rounded-2xl border border-[#C8D9E6]/90 bg-[#FFFFFF]/90 p-6 shadow-[0_12px_30px_-20px_rgba(47,65,86,0.2)] backdrop-blur-sm transition-colors duration-200 hover:border-[#567C8D]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[32px] top-7 h-4 w-4 rounded-full border-[3px] border-[#567C8D] bg-[#FFFFFF] shadow-[0_0_12px_rgba(86,124,141,0.45)] sm:-left-[44px]"
                />
                <p className="font-mono text-xs font-medium tabular-nums text-[#567C8D]">
                  {item.period}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#2F4156]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#567C8D]">
                  {item.subtitle}
                </p>
                <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-[#435B6B]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
