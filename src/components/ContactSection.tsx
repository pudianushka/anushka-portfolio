import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { EmailIcon, GitHubIcon, LinkedInIcon, PhoneIcon } from './BrandIcons';
import MagneticButton from './MagneticButton';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${RESUME_DATA.email}?subject=Hello%20Anushka%20%E2%80%94%20Internship%20Opportunity`;

  const headlineLines = ['Let’s Connect', 'for Internship', 'Opportunities'];

  const contactRows = [
    {
      label: 'Email',
      value: RESUME_DATA.email,
      href: `mailto:${RESUME_DATA.email}`,
      external: false,
      icon: EmailIcon,
    },
    {
      label: 'Phone',
      value: RESUME_DATA.phone,
      href: RESUME_DATA.phoneHref,
      external: false,
      icon: PhoneIcon,
    },
    {
      label: 'LinkedIn',
      value: `linkedin.com/in/${RESUME_DATA.linkedin.handle}`,
      href: RESUME_DATA.linkedin.url,
      external: true,
      icon: LinkedInIcon,
    },
    {
      label: 'GitHub',
      value: `github.com/${RESUME_DATA.github.handle}`,
      href: RESUME_DATA.github.url,
      external: true,
      icon: GitHubIcon,
    },
  ];

  return (
    <section
      id="contact"
      className="relative bg-[#F5EFEB]/72 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            {/* Large masked line-by-line text reveal */}
            <h2 className="font-display text-[clamp(2.35rem,4.6vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#2F4156]">
              {headlineLines.map((line, idx) => (
                <span key={line} className="block overflow-hidden py-0.5">
                  <motion.span
                    initial={prefersReduced ? false : { y: '108%' }}
                    whileInView={{ y: '0%' }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.62,
                      delay: idx * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`block ${idx === 1 ? 'text-[#567C8D]' : ''}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>

            <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-[#435B6B]">
              I am a fresher actively seeking software engineering internships in full-stack Java, Spring Boot, React.js, or applied AI. Feel free to reach out directly by email.
            </p>

            {/* Magnetic Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <a
                  href={mailtoHref}
                  className="btn-shine inline-flex items-center gap-2 rounded-xl bg-[#2F4156] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 shadow-[0_12px_28px_-12px_rgba(47,65,86,0.45)] transition-colors duration-150 hover:bg-[#567C8D]"
                >
                  <EmailIcon className="h-4 w-4" />
                  Email Anushka
                </a>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-shine inline-flex items-center gap-2 rounded-xl border border-[#C8D9E6] bg-[#FFFFFF] px-5 py-3.5 text-sm font-medium text-[#2F4156] whitespace-nowrap shrink-0 shadow-sm transition-colors duration-150 hover:border-[#567C8D] hover:text-[#567C8D]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#567C8D]" aria-hidden="true" />
                      Email Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>
              </MagneticButton>

              <MagneticButton strength={0.18}>
                <a
                  href={RESUME_DATA.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#567C8D] whitespace-nowrap shrink-0 transition-colors hover:text-[#2F4156]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View Resume
                </a>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6 lg:self-end">
            <div className="rounded-2xl border border-[#C8D9E6] bg-[#FFFFFF]/90 p-2 shadow-[0_14px_34px_-22px_rgba(47,65,86,0.22)] backdrop-blur-sm">
              {contactRows.map((row, idx) => {
                const Icon = row.icon;
                return (
                  <a
                    key={row.label}
                    href={row.href}
                    target={row.external ? '_blank' : undefined}
                    rel={row.external ? 'noopener noreferrer' : undefined}
                    className={`group flex items-center justify-between gap-4 rounded-xl px-4 py-4 transition-colors hover:bg-[#F5EFEB]/80 ${
                      idx < contactRows.length - 1 ? 'border-b border-[#C8D9E6]/50' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5EFEB] text-[#567C8D] transition-colors group-hover:bg-[#2F4156] group-hover:text-[#FFFFFF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#567C8D]">
                          {row.label}
                        </p>
                        <p className="truncate text-[15px] font-medium text-[#2F4156] transition-colors group-hover:text-[#567C8D]">
                          {row.value}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#567C8D] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2F4156]"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
