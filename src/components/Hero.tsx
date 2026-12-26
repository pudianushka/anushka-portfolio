import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { EmailIcon, GitHubIcon, LinkedInIcon } from './BrandIcons';
import HeroStackCard from './HeroStackCard';

const PROFILE_PHOTO_PATH = '/assets/aistudio/photo_702717a2.jpg';

function HighlightWord({ word, delay }: { word: string; delay: number }) {
  const prefersReduced = useReducedMotion();

  return (
    <span className="relative inline-block whitespace-nowrap text-[#567C8D]">
      <span className="relative z-10">{word}</span>
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 bottom-[0.04em] z-0 h-[0.14em] origin-left rounded-full bg-[#C8D9E6]"
      />
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 -bottom-[0.02em] z-10 h-[2.5px] origin-left rounded-full bg-[#567C8D]"
      />
    </span>
  );
}

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const [dropComplete, setDropComplete] = useState(Boolean(prefersReduced));
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setDropComplete(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setDropComplete(true);
    }, 1520);

    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  const mailtoHref = `mailto:${RESUME_DATA.email}?subject=Hello%20Anushka%20%E2%80%94%20Internship%20Opportunity`;
  const letters = Array.from(RESUME_DATA.name);
  const [summaryBefore, summaryAfter] = RESUME_DATA.summary.split(RESUME_DATA.education.institution);

  return (
    <section
      id="top"
      className="relative w-full pt-10 pb-14 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10 xl:gap-14">
          {/* Text Column */}
          <div className="order-2 flex flex-col justify-center lg:order-1">
            <p className="text-center text-sm font-medium text-[#567C8D] lg:text-left">
              {RESUME_DATA.roleLine}
            </p>

            {/* Largest text: Hero Name */}
            <h1
              aria-label={RESUME_DATA.name}
              className="mt-4 text-center font-display text-[clamp(2.9rem,5.6vw,4.95rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[#2F4156] lg:text-left"
            >
              {dropComplete ? (
                <span className="hero-name-glow inline-block">{RESUME_DATA.name}</span>
              ) : (
                <span aria-hidden="true" className="inline-block">
                  {letters.map((char, idx) =>
                    char === ' ' ? (
                      <span key={`space-${idx}`} className="inline-block w-[0.26em]">
                        &nbsp;
                      </span>
                    ) : (
                      <motion.span
                        key={`${char}-${idx}`}
                        initial={{ opacity: 0, y: -44 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          type: 'spring',
                          bounce: 0.42,
                          duration: 0.78,
                          delay: idx * 0.055,
                        }}
                        className="inline-block text-[#2F4156]"
                      >
                        {char}
                      </motion.span>
                    )
                  )}
                </span>
              )}
            </h1>

            {/* Highlighted bold headline below name */}
            <motion.h2
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-4 max-w-[22ch] text-center font-display text-[clamp(1.4rem,2.6vw,2.25rem)] font-bold leading-[1.2] tracking-[-0.025em] text-[#2F4156] lg:mx-0 lg:text-left"
              style={{ textWrap: 'balance' }}
            >
              Building full-stack software with{' '}
              <HighlightWord word="Java" delay={0.5} />,{' '}
              <HighlightWord word="React" delay={0.72} />, and{' '}
              <HighlightWord word="applied AI" delay={0.94} />.
            </motion.h2>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-5 max-w-[54ch] text-center text-base leading-[1.68] text-[#435B6B] lg:mx-0 lg:text-left"
            >
              {summaryBefore}
              <strong className="box-decoration-clone rounded bg-[#C8D9E6]/55 px-1 py-0.5 font-bold text-[#2F4156]">
                {RESUME_DATA.education.institution}
              </strong>
              {summaryAfter}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <a
                href={mailtoHref}
                className="btn-shine inline-flex items-center gap-2 rounded-lg bg-[#2F4156] px-5 py-3 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 shadow-[0_10px_24px_-12px_rgba(47,65,86,0.45)] transition-colors duration-150 hover:bg-[#567C8D]"
              >
                <EmailIcon className="h-4 w-4" />
                Get in Touch
              </a>
              <a
                href="#projects"
                className="group inline-flex items-center gap-1.5 rounded-lg border border-[#C8D9E6] bg-[#FFFFFF]/90 px-4 py-3 text-sm font-semibold text-[#2F4156] whitespace-nowrap shrink-0 shadow-sm backdrop-blur-sm transition-colors duration-150 hover:border-[#567C8D] hover:text-[#567C8D]"
              >
                View Selected Projects
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Quick social row with small recognisable icons beside every mention */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-t border-[#C8D9E6]/80 pt-6 text-sm text-[#435B6B] lg:justify-start">
              <a
                href={RESUME_DATA.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#2F4156] transition-colors hover:text-[#567C8D]"
              >
                <GitHubIcon className="h-4 w-4 text-[#567C8D]" />
                GitHub
              </a>
              <span aria-hidden="true" className="text-[#C8D9E6]">·</span>
              <a
                href={RESUME_DATA.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#2F4156] transition-colors hover:text-[#567C8D]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#567C8D]" />
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-[#C8D9E6]">·</span>
              <a
                href={`mailto:${RESUME_DATA.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#2F4156] transition-colors hover:text-[#567C8D]"
              >
                <EmailIcon className="h-4 w-4 text-[#567C8D]" />
                {RESUME_DATA.email}
              </a>
            </div>
          </div>

          {/* Right Visual Column: Medium circular portrait (200px mobile, 300–330px desktop) + Layered Skills Card beside it */}
          <div className="order-1 flex flex-col items-center justify-center gap-7 sm:flex-row lg:order-2 lg:flex-col xl:flex-row xl:gap-6">
            {/* Circular Profile Photo — ONLY the thin gradient ring rotates */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.62, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="float-gentle relative shrink-0"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-[#C8D9E6]/65 via-[#F5EFEB]/40 to-[#567C8D]/25 blur-2xl"
              />

              <div className="relative h-[200px] w-[200px] sm:h-[240px] sm:w-[240px] lg:h-[300px] lg:w-[300px] xl:h-[328px] xl:w-[328px]">
                <div
                  aria-hidden="true"
                  className="photo-ring-spin absolute inset-0 rounded-full"
                />
                <div className="absolute inset-[4px] overflow-hidden rounded-full bg-[#FFFFFF] p-[5px] shadow-[0_18px_40px_-16px_rgba(47,65,86,0.28)]">
                  {imgError ? (
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#F5EFEB] font-display text-4xl font-semibold text-[#2F4156]">
                      AP
                    </div>
                  ) : (
                    <img
                      src={PROFILE_PHOTO_PATH}
                      alt="Anushka Pudi portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full rounded-full object-cover object-[56%_18%]"
                    />
                  )}
                </div>
              </div>
            </motion.div>

            {/* Layered Skills Diagram Card beside photo */}
            <HeroStackCard />
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 rounded-2xl border border-[#C8D9E6]/85 bg-[#FFFFFF]/88 px-6 py-7 shadow-[0_14px_34px_-22px_rgba(47,65,86,0.22)] backdrop-blur-md sm:px-8 lg:mt-16 lg:grid-cols-4">
          {RESUME_DATA.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-[#567C8D] tabular-nums sm:text-[28px]">
                {metric.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-[#2F4156]">{metric.label}</span>
              <span className="mt-0.5 text-xs text-[#435B6B]">{metric.detail}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
