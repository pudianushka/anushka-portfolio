import { useState } from 'react';
import type { ProjectItem } from '../data/resume';
import ProjectArtwork from './ProjectArtwork';

const FRAME = 'aspect-[16/10] w-full rounded-xl border border-[#C8D9E6] bg-[#F5EFEB] object-cover object-top';

/** First screenshot of a project; falls back to the illustration if there is none. */
export function ProjectPreview({ project }: { project: ProjectItem }) {
  const [failed, setFailed] = useState(false);
  const src = project.screenshots?.[0];

  if (!src || failed) return <ProjectArtwork artworkKey={project.artworkKey} />;

  return (
    <img
      src={src}
      alt={`${project.title} application screenshot`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={FRAME}
    />
  );
}

/** Preview followed by any further screenshots, for the details dialog. */
export function ProjectGallery({ project }: { project: ProjectItem }) {
  const [missing, setMissing] = useState<string[]>([]);
  const extras = (project.screenshots ?? []).slice(1).filter((src) => !missing.includes(src));

  return (
    <div className="space-y-3">
      <ProjectPreview project={project} />
      {extras.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {extras.map((src, i) => (
            <a key={src} href={src} target="_blank" rel="noopener noreferrer">
              <img
                src={src}
                alt={`${project.title} screenshot ${i + 2}`}
                onError={() => setMissing((prev) => [...prev, src])}
                className={FRAME}
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectLogo({ src }: { src?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return <img src={src} alt="" onError={() => setFailed(true)} className="h-8 w-8 shrink-0 rounded-lg object-contain" />;
}
