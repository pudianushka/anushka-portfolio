import { motion, useReducedMotion } from 'framer-motion';
import { RESUME_DATA } from '../data/resume';
import { EmailIcon, GitHubIcon, LinkedInIcon } from './BrandIcons';

export default function Footer() {
  const prefersReduced = useReducedMotion();

  const socialItems = [
    {
      name: 'LinkedIn',
      handle: RESUME_DATA.linkedin.handle,
      url: RESUME_DATA.linkedin.url,
      icon: <LinkedInIcon className="h-9 w-9 sm:h-10 sm:w-10" />,
    },
    {
      name: 'GitHub',
      handle: RESUME_DATA.github.handle,
      url: RESUME_DATA.github.url,
      icon: <GitHubIcon className="h-9 w-9 sm:h-10 sm:w-10" />,
    },
  ];

  return (
    <footer className="relative border-t border-[#C8D9E6]/80 bg-[#FFFFFF]/90 backdrop-blur-md">
      {/* Large prominent LinkedIn & GitHub icons with lift + glow */}
      <div className="mx-auto max-w-[1200px] px-5 pt-14 pb-12 sm:px-8">
        <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-16">
          {socialItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.name} (${item.handle})`}
              whileHover={prefersReduced ? undefined : { y: -8, scale: 1.06 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="group flex flex-col items-center gap-3 focus-visible:rounded-2xl"
            >
              <span className="social-glow-tile flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F5EFEB] text-[#2F4156] group-hover:bg-[#567C8D] group-hover:text-[#FFFFFF] sm:h-24 sm:w-24">
                {item.icon}
              </span>
              <span className="font-mono text-xs font-medium tracking-wide text-[#435B6B] transition-colors duration-150 group-hover:text-[#2F4156]">
                {item.handle}
              </span>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Bottom copyright & links bar */}
      <div className="border-t border-[#C8D9E6]/70">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 py-7 text-sm text-[#435B6B] sm:flex-row sm:items-center sm:px-8">
          <p className="font-display font-medium text-[#2F4156]">
            {RESUME_DATA.name}
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium">
            <a href="#about" className="transition-colors hover:text-[#2F4156]">
              About
            </a>
            <a href="#skills" className="transition-colors hover:text-[#2F4156]">
              Skills
            </a>
            <a href="#projects" className="transition-colors hover:text-[#2F4156]">
              Projects
            </a>
            <a href="#education" className="transition-colors hover:text-[#2F4156]">
              Education
            </a>
            <a href="#credentials" className="transition-colors hover:text-[#2F4156]">
              Credentials
            </a>
            <a
              href={`mailto:${RESUME_DATA.email}`}
              className="inline-flex items-center gap-1 transition-colors hover:text-[#2F4156]"
            >
              <EmailIcon className="h-3.5 w-3.5 text-[#567C8D]" />
              Email
            </a>
          </nav>

          <p className="text-xs">© 2027 {RESUME_DATA.name}</p>
        </div>
      </div>
    </footer>
  );
}
