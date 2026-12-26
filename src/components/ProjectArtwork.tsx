import type { ProjectItem } from '../data/resume';

interface ProjectArtworkProps {
  artworkKey: ProjectItem['artworkKey'];
  className?: string;
}

export default function ProjectArtwork({ artworkKey, className = '' }: ProjectArtworkProps) {
  if (artworkKey === 'metracheck') {
    return (
      <div
        className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#C8D9E6] bg-[#F5EFEB]/75 p-6 ${className}`}
      >
        <svg
          viewBox="0 0 380 220"
          className="h-full w-full max-w-[360px]"
          role="img"
          aria-label="Schematic representation of packaged-product compliance label review"
        >
          <defs>
            <pattern id="mc-dots-ref" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1" fill="#C8D9E6" />
            </pattern>
          </defs>
          <rect width="380" height="220" fill="url(#mc-dots-ref)" />

          {/* Package card */}
          <rect x="44" y="34" width="136" height="152" rx="10" fill="#FFFFFF" stroke="#2F4156" strokeWidth="1.25" />
          <rect x="60" y="54" width="64" height="8" rx="2" fill="#2F4156" />
          <rect x="60" y="70" width="100" height="5" rx="2" fill="#C8D9E6" />
          <rect x="60" y="82" width="84" height="5" rx="2" fill="#C8D9E6" />
          <line x1="60" y1="100" x2="164" y2="100" stroke="#C8D9E6" strokeWidth="1" />
          <rect x="60" y="114" width="52" height="5" rx="2" fill="#567C8D" />
          <rect x="60" y="126" width="90" height="5" rx="2" fill="#C8D9E6" />
          <rect x="60" y="138" width="76" height="5" rx="2" fill="#C8D9E6" />
          {/* Barcode bars */}
          <g fill="#2F4156" opacity="0.82">
            <rect x="60" y="156" width="2" height="16" />
            <rect x="65" y="156" width="4" height="16" />
            <rect x="72" y="156" width="1.5" height="16" />
            <rect x="77" y="156" width="3" height="16" />
            <rect x="83" y="156" width="2" height="16" />
            <rect x="89" y="156" width="4" height="16" />
            <rect x="96" y="156" width="2" height="16" />
            <rect x="101" y="156" width="3" height="16" />
            <rect x="107" y="156" width="1.5" height="16" />
          </g>

          <line x1="180" y1="110" x2="216" y2="110" stroke="#567C8D" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="180" cy="110" r="3" fill="#567C8D" />

          {/* Compliance check panel */}
          <rect x="216" y="48" width="122" height="124" rx="10" fill="#FFFFFF" stroke="#567C8D" strokeWidth="1.4" />
          <text x="232" y="72" className="fill-[#567C8D] font-mono text-[9.5px] font-medium">
            LABEL CHECK
          </text>
          <g>
            <rect x="232" y="88" width="10" height="10" rx="2" fill="#567C8D" />
            <path d="M234.5 93l1.8 1.8 3.2-3.4" stroke="#FFFFFF" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="249" y="90.5" width="70" height="5" rx="2" fill="#2F4156" opacity="0.78" />
          </g>
          <g>
            <rect x="232" y="112" width="10" height="10" rx="2" fill="#567C8D" />
            <path d="M234.5 117l1.8 1.8 3.2-3.4" stroke="#FFFFFF" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="249" y="114.5" width="60" height="5" rx="2" fill="#2F4156" opacity="0.78" />
          </g>
          <g>
            <rect x="232" y="136" width="10" height="10" rx="2" fill="#C8D9E6" fillOpacity="0.4" stroke="#567C8D" strokeWidth="1.2" />
            <rect x="249" y="138.5" width="72" height="5" rx="2" fill="#C8D9E6" />
          </g>
        </svg>
      </div>
    );
  }

  if (artworkKey === 'scholars-desk') {
    return (
      <div
        className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#C8D9E6] bg-[#C8D9E6]/30 p-6 ${className}`}
      >
        <svg
          viewBox="0 0 380 220"
          className="h-full w-full max-w-[360px]"
          role="img"
          aria-label="Schematic representation of an academic paper library and research workspace"
        >
          <rect x="86" y="28" width="142" height="162" rx="8" fill="#F5EFEB" stroke="#C8D9E6" strokeWidth="1.1" />
          <rect x="108" y="40" width="142" height="162" rx="8" fill="#FFFFFF" stroke="#567C8D" strokeOpacity="0.45" strokeWidth="1.1" />
          <rect x="44" y="48" width="212" height="140" rx="10" fill="#FFFFFF" stroke="#2F4156" strokeWidth="1.25" />

          <line x1="44" y1="74" x2="256" y2="74" stroke="#C8D9E6" strokeWidth="1" />
          <rect x="60" y="58" width="44" height="6" rx="2" fill="#2F4156" />
          <rect x="210" y="58" width="30" height="6" rx="2" fill="#567C8D" />

          <line x1="108" y1="74" x2="108" y2="188" stroke="#C8D9E6" strokeWidth="1" />
          <rect x="58" y="90" width="36" height="5" rx="2" fill="#2F4156" opacity="0.75" />
          <rect x="58" y="106" width="30" height="4" rx="2" fill="#C8D9E6" />
          <rect x="58" y="118" width="34" height="4" rx="2" fill="#C8D9E6" />
          <rect x="58" y="130" width="26" height="4" rx="2" fill="#C8D9E6" />
          <rect x="58" y="150" width="36" height="5" rx="2" fill="#567C8D" opacity="0.85" />
          <rect x="58" y="164" width="28" height="4" rx="2" fill="#C8D9E6" />

          <rect x="126" y="90" width="96" height="7" rx="2" fill="#2F4156" />
          <rect x="126" y="106" width="112" height="4.5" rx="2" fill="#C8D9E6" />
          <rect x="126" y="117" width="104" height="4.5" rx="2" fill="#C8D9E6" />
          <rect x="126" y="128" width="110" height="4.5" rx="2" fill="#C8D9E6" />

          <rect x="126" y="144" width="112" height="28" rx="5" fill="#F5EFEB" stroke="#C8D9E6" strokeWidth="1" />
          <rect x="136" y="153" width="68" height="4" rx="2" fill="#567C8D" />
          <rect x="136" y="162" width="48" height="3.5" rx="1.75" fill="#2F4156" opacity="0.55" />

          <rect x="272" y="72" width="64" height="86" rx="8" fill="#567C8D" />
          <text x="304" y="114" textAnchor="middle" className="fill-[#FFFFFF] font-mono text-[11px] font-semibold">
            PDF
          </text>
          <rect x="288" y="128" width="32" height="3.5" rx="1.75" fill="#FFFFFF" opacity="0.65" />
          <rect x="288" y="136" width="22" height="3.5" rx="1.75" fill="#FFFFFF" opacity="0.45" />
        </svg>
      </div>
    );
  }

  if (artworkKey === 'campus-connect') {
    return (
      <div
        className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#C8D9E6] bg-[#F5EFEB]/75 p-6 ${className}`}
      >
        <svg
          viewBox="0 0 380 220"
          className="h-full w-full max-w-[360px]"
          role="img"
          aria-label="Schematic network representing student peer support and mentoring workflows"
        >
          <line x1="190" y1="110" x2="88" y2="68" stroke="#C8D9E6" strokeWidth="1.5" />
          <line x1="190" y1="110" x2="292" y2="68" stroke="#567C8D" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="190" y1="110" x2="108" y2="168" stroke="#567C8D" strokeOpacity="0.8" strokeWidth="1.5" />
          <line x1="190" y1="110" x2="274" y2="166" stroke="#C8D9E6" strokeWidth="1.5" />
          <line x1="88" y1="68" x2="108" y2="168" stroke="#C8D9E6" strokeWidth="1.1" />
          <line x1="292" y1="68" x2="274" y2="166" stroke="#C8D9E6" strokeWidth="1.1" />

          <g>
            <circle cx="88" cy="68" r="22" fill="#FFFFFF" stroke="#2F4156" strokeWidth="1.2" />
            <text x="88" y="71.5" textAnchor="middle" className="fill-[#2F4156] font-mono text-[8.5px]">
              Peers
            </text>
          </g>
          <g>
            <circle cx="292" cy="68" r="22" fill="#FFFFFF" stroke="#567C8D" strokeWidth="1.3" />
            <text x="292" y="71.5" textAnchor="middle" className="fill-[#567C8D] font-mono text-[8.5px]">
              Mentor
            </text>
          </g>
          <g>
            <circle cx="108" cy="168" r="22" fill="#FFFFFF" stroke="#567C8D" strokeWidth="1.3" />
            <text x="108" y="171.5" textAnchor="middle" className="fill-[#567C8D] font-mono text-[8.5px]">
              Issues
            </text>
          </g>
          <g>
            <circle cx="274" cy="166" r="22" fill="#FFFFFF" stroke="#2F4156" strokeWidth="1.2" />
            <text x="274" y="169.5" textAnchor="middle" className="fill-[#2F4156] font-mono text-[8.5px]">
              Support
            </text>
          </g>

          <circle cx="190" cy="110" r="34" fill="#2F4156" />
          <text x="190" y="108" textAnchor="middle" className="fill-[#FFFFFF] font-display text-[10.5px] font-semibold">
            Campus
          </text>
          <text x="190" y="121" textAnchor="middle" className="fill-[#C8D9E6] font-mono text-[8.5px]">
            Hub
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#C8D9E6] bg-[#C8D9E6]/30 p-6 ${className}`}
    >
      <svg
        viewBox="0 0 380 220"
        className="h-full w-full max-w-[360px]"
        role="img"
        aria-label="Schematic representation of academic resource organization and learning progress tracks"
      >
        <line x1="48" y1="176" x2="332" y2="176" stroke="#C8D9E6" strokeWidth="1.4" />

        <g>
          <rect x="56" y="114" width="66" height="62" rx="8" fill="#FFFFFF" stroke="#C8D9E6" strokeWidth="1.2" />
          <rect x="68" y="129" width="38" height="5" rx="2" fill="#567C8D" />
          <rect x="68" y="142" width="42" height="4" rx="2" fill="#C8D9E6" />
          <rect x="68" y="152" width="30" height="4" rx="2" fill="#C8D9E6" />
        </g>

        <g>
          <rect x="138" y="80" width="66" height="96" rx="8" fill="#FFFFFF" stroke="#2F4156" strokeWidth="1.25" />
          <rect x="150" y="96" width="38" height="5" rx="2" fill="#2F4156" />
          <rect x="150" y="110" width="42" height="4" rx="2" fill="#C8D9E6" />
          <rect x="150" y="120" width="34" height="4" rx="2" fill="#C8D9E6" />
          <rect x="150" y="138" width="42" height="6" rx="2" fill="#F5EFEB" />
          <rect x="150" y="150" width="30" height="4" rx="2" fill="#567C8D" />
        </g>

        <g>
          <rect x="220" y="46" width="100" height="130" rx="8" fill="#2F4156" />
          <text x="236" y="72" className="fill-[#C8D9E6] font-mono text-[9px] font-medium">
            ROADMAP
          </text>
          <rect x="236" y="88" width="68" height="5" rx="2" fill="#FFFFFF" />
          <rect x="236" y="102" width="54" height="4" rx="2" fill="#FFFFFF" opacity="0.65" />
          <rect x="236" y="122" width="68" height="5" rx="2" fill="#C8D9E6" />
          <rect x="236" y="136" width="44" height="4" rx="2" fill="#FFFFFF" opacity="0.6" />
          <rect x="236" y="154" width="68" height="5" rx="2" fill="#567C8D" />
        </g>
      </svg>
    </div>
  );
}
