import { RESUME_DATA } from '../data/resume';

export default function MarqueeDivider() {
  const repeated = [...RESUME_DATA.marqueeItems, ...RESUME_DATA.marqueeItems];

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-[#C8D9E6]/75 bg-[#F5EFEB]/80 py-4 backdrop-blur-sm"
    >
      <div className="marquee-track flex items-center gap-10 pr-10">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap shrink-0">
            <span className="font-display text-sm font-medium tracking-tight text-[#2F4156]">
              {item}
            </span>
            <span className="text-[#567C8D]">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
