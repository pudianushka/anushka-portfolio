import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Database, Layout, Server } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

const STACK_LAYERS = [
  {
    id: 'ai',
    label: 'AI · LLMs · RAG',
    sub: 'Currently exploring',
    icon: BrainCircuit,
    surface: 'bg-[#2F4156] text-[#FFFFFF] border-[#2F4156]',
    subColor: 'text-[#C8D9E6]',
    iconBg: 'bg-[#567C8D] text-[#FFFFFF]',
  },
  {
    id: 'frontend',
    label: 'React.js · UI',
    sub: 'HTML · CSS · JavaScript',
    icon: Layout,
    surface: 'bg-[#567C8D] text-[#FFFFFF] border-[#567C8D]',
    subColor: 'text-[#F5EFEB]',
    iconBg: 'bg-[#FFFFFF]/20 text-[#FFFFFF]',
  },
  {
    id: 'backend',
    label: 'Java 21 · Spring Boot',
    sub: 'Hibernate · REST APIs',
    icon: Server,
    surface: 'bg-[#FFFFFF] text-[#2F4156] border-[#C8D9E6]',
    subColor: 'text-[#567C8D]',
    iconBg: 'bg-[#C8D9E6]/50 text-[#2F4156]',
  },
  {
    id: 'data',
    label: 'MySQL · Data',
    sub: 'Relational schemas & SQL',
    icon: Database,
    surface: 'bg-[#F5EFEB] text-[#2F4156] border-[#C8D9E6]',
    subColor: 'text-[#435B6B]',
    iconBg: 'bg-[#FFFFFF] text-[#567C8D]',
  },
];

export default function HeroStackCard() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="relative w-full max-w-[310px] rounded-2xl border border-[#C8D9E6]/90 bg-[#FFFFFF]/88 p-5 shadow-[0_18px_40px_-20px_rgba(47,65,86,0.22)] backdrop-blur-md">
      <div className="flex items-center justify-between gap-2 border-b border-[#C8D9E6]/70 pb-3">
        <div>
          <p className="font-mono text-[11px] tabular-nums text-[#567C8D]">Profile · 2024–2028</p>
          <p className="font-display text-sm font-semibold text-[#2F4156]">{RESUME_DATA.name}</p>
        </div>
        <span className="font-mono text-xs font-medium text-[#567C8D]">AP</span>
      </div>

      {/* Layered stack — each layer slides in one by one, floats gently, highlights on hover */}
      <div className="mt-4 space-y-2.5">
        {STACK_LAYERS.map((layer, idx) => {
          const Icon = layer.icon;
          const isHighlighted = activeId === layer.id;

          return (
            <motion.div
              key={layer.id}
              initial={prefersReduced ? false : { opacity: 0, x: 34 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.52,
                delay: 0.25 + idx * 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={() => setActiveId(layer.id)}
              onMouseLeave={() => setActiveId(null)}
              style={{ animationDelay: `${idx * 0.45}s` }}
              className={`float-skill flex items-center gap-3 rounded-xl border px-3.5 py-2.5 transition-all duration-200 ${layer.surface} ${
                isHighlighted
                  ? 'scale-[1.03] -translate-x-1 shadow-[0_12px_26px_-10px_rgba(47,65,86,0.34)] ring-2 ring-[#C8D9E6]'
                  : 'shadow-sm'
              }`}
            >
              <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${layer.iconBg}`}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-xs font-semibold tracking-tight">
                  {layer.label}
                </p>
                <p className={`truncate text-[11px] ${layer.subColor}`}>
                  {layer.sub}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#C8D9E6]/70 pt-3 text-[11px] text-[#435B6B]">
        <span>SVECW, Bhimavaram</span>
        <span className="font-mono font-semibold tabular-nums text-[#2F4156]">CGPA 8.33</span>
      </div>
    </div>
  );
}
