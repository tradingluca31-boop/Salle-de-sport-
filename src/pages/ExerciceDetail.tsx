import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, X, ExternalLink, Dumbbell, Flame } from 'lucide-react';
import { getExerciseById } from '@/data/exercises';
import { VideoPlayer } from '@/components/VideoPlayer';
import { Timer } from '@/components/Timer';

export default function ExerciceDetail() {
  const { id } = useParams();
  const ex = id ? getExerciseById(id) : undefined;

  if (!ex) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="heading text-3xl mb-3">Exercice introuvable</h1>
        <Link to="/exercices" className="btn-primary">Retour à la liste</Link>
      </div>
    );
  }

  const restSec = parseRestSeconds(ex.rest);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/exercices" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6">
        <ArrowLeft size={16} /> Retour
      </Link>

      <div className="grid lg:grid-cols-[1fr_340px] gap-8">
        <div>
          <div className="flex flex-wrap gap-2 mb-3">
            {ex.muscles.map((m) => (
              <span key={m} className="chip capitalize">{m}</span>
            ))}
            <span className="chip capitalize">
              <Flame size={12} /> {ex.difficulty}
            </span>
            <span className="chip">
              <Dumbbell size={12} /> {ex.equipment.join(', ')}
            </span>
          </div>

          <h1 className="heading text-4xl sm:text-5xl mb-4">{ex.name}</h1>
          <p className="text-white/70 text-lg mb-8 max-w-2xl">{ex.description}</p>

          {ex.videoUrl ? (
            <VideoPlayer url={ex.videoUrl} title={`Démonstration : ${ex.name}`} />
          ) : (
            <div className="aspect-video rounded-2xl bg-white/5 border border-white/10 grid place-items-center">
              <div className="text-white/40 text-sm">Vidéo à venir</div>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4 mt-8">
            <div className="card">
              <h3 className="heading text-lg mb-3 flex items-center gap-2">
                <Check className="text-brand-400" size={18} /> Les bons conseils
              </h3>
              <ul className="space-y-2">
                {ex.tips.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-2 shrink-0" />
                    <span className="text-white/80">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="heading text-lg mb-3 flex items-center gap-2">
                <X className="text-red-400" size={18} /> Erreurs à éviter
              </h3>
              <ul className="space-y-2">
                {ex.mistakes.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                    <span className="text-white/80">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 card spotlight">
            <h3 className="heading text-lg mb-3">Envie d'en savoir plus ?</h3>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://www.espace-musculation.com/?s=${encodeURIComponent(ex.name)}`}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost text-sm"
              >
                espace-musculation.com <ExternalLink size={14} />
              </a>
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(ex.name + ' exercice français')}`}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost text-sm"
              >
                Autres vidéos YouTube <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card">
            <h3 className="heading text-lg mb-4">Consignes</h3>
            <div className="space-y-3 text-sm">
              <Row label="Séries" value={`${ex.sets}`} />
              <Row label="Répétitions" value={ex.reps} />
              <Row label="Repos" value={ex.rest} />
              <Row label="Difficulté" value={ex.difficulty} />
            </div>
          </div>
          <Timer seconds={restSec} label="Minuteur de repos" />
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-white/50">{label}</span>
      <span className="font-semibold capitalize">{value}</span>
    </div>
  );
}

function parseRestSeconds(rest: string): number {
  const m = rest.match(/(\d+)/);
  if (!m) return 45;
  const n = parseInt(m[1], 10);
  return /min/.test(rest) ? n * 60 : n;
}
