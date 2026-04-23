import { useState } from 'react';
import { Play } from 'lucide-react';

/** YouTube embed avec lazy-load (premier clic = charge iframe). */
export function VideoPlayer({ url, title }: { url: string; title?: string }) {
  const [play, setPlay] = useState(false);

  const videoId = extractYoutubeId(url);
  const thumb = videoId
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    : undefined;

  return (
    <div className="relative aspect-video rounded-2xl overflow-hidden bg-ink-800 border border-white/10">
      {!play && thumb && (
        <button
          className="absolute inset-0 group cursor-pointer"
          onClick={() => setPlay(true)}
          aria-label={title ? `Lire ${title}` : 'Lire la vidéo'}
        >
          <img src={thumb} alt={title ?? 'Aperçu vidéo'} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="w-20 h-20 rounded-full bg-brand-500/90 group-hover:bg-brand-400 grid place-items-center shadow-2xl shadow-brand-600/60 group-hover:scale-110 transition">
              <Play size={32} className="ml-1 text-white" fill="white" />
            </span>
          </div>
          {title && (
            <span className="absolute bottom-4 left-4 right-4 text-left font-semibold">
              {title}
            </span>
          )}
        </button>
      )}
      {play && (
        <iframe
          src={`${url}?autoplay=1&rel=0`}
          title={title ?? 'Vidéo'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      )}
    </div>
  );
}

function extractYoutubeId(url: string): string | undefined {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|watch\?v=|v\/))([\w-]{11})/);
  return m?.[1];
}
