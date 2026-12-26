import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_STATEMENT = [
  { text: 'I', highlight: false },
  { text: 'am', highlight: false },
  { text: 'a', highlight: false },
  { text: 'sixth-semester', highlight: false },
  { text: 'Information', highlight: true },
  { text: 'Technology', highlight: true },
  { text: 'student', highlight: false },
  { text: 'focused', highlight: false },
  { text: 'on', highlight: false },
  { text: 'engineering', highlight: false },
  { text: 'structured', highlight: false },
  { text: 'backend', highlight: true },
  { text: 'APIs', highlight: true },
  { text: 'with', highlight: false },
  { text: 'Java,', highlight: true },
  { text: 'Spring', highlight: true },
  { text: 'Boot,', highlight: true },
  { text: 'and', highlight: false },
  { text: 'MySQL—paired', highlight: false },
  { text: 'with', highlight: false },
  { text: 'clean', highlight: false },
  { text: 'React.js', highlight: true },
  { text: 'interfaces', highlight: false },
  { text: 'and', highlight: false },
  { text: 'practical', highlight: false },
  { text: 'AI,', highlight: true },
  { text: 'LLMs,', highlight: true },
  { text: 'and', highlight: false },
  { text: 'RAG', highlight: true },
  { text: 'workflows.', highlight: false },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.about-word');
      gsap.fromTo(
        words,
        { opacity: 0.24 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'center 48%',
            scrub: 0.35,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="rounded-3xl border border-[#C8D9E6]/80 bg-[#FFFFFF]/82 p-8 shadow-[0_18px_46px_-26px_rgba(47,65,86,0.22)] backdrop-blur-md sm:p-12 lg:p-16">
          <p className="font-mono text-xs font-medium text-[#567C8D]">
            About
          </p>

          <p
            className="mt-6 font-display text-[clamp(1.6rem,3.3vw,2.75rem)] font-semibold leading-[1.28] tracking-[-0.025em]"
            style={{ textWrap: 'balance' }}
          >
            {ABOUT_STATEMENT.map((word, idx) => (
              <span
                key={`${word.text}-${idx}`}
                className={`about-word mr-[0.26em] inline-block transition-colors ${
                  word.highlight ? 'text-[#567C8D]' : 'text-[#2F4156]'
                }`}
              >
                {word.text}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
