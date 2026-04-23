import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { EXERCISES } from '@/data/exercises';
import { ExerciseCard } from '@/components/ExerciseCard';
import { Section } from '@/components/Section';
import { BodyViewer3D } from '@/components/BodyViewer3D';
import type { MuscleGroup } from '@/lib/types';

const FILTERS: { key: MuscleGroup | 'tous'; label: string }[] = [
  { key: 'tous', label: 'Tous' },
  { key: 'ventre', label: 'Ventre / Abdos' },
  { key: 'bras', label: 'Bras' },
  { key: 'dos', label: 'Dos' },
  { key: 'cardio', label: 'Cardio' },
  { key: 'jambes', label: 'Jambes' },
];

export default function Exercices() {
  const [filter, setFilter] = useState<MuscleGroup | 'tous'>('tous');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return EXERCISES.filter((ex) => {
      const matchMuscle = filter === 'tous' || ex.muscles.includes(filter);
      const matchQuery =
        !query ||
        ex.name.toLowerCase().includes(query.toLowerCase()) ||
        ex.description.toLowerCase().includes(query.toLowerCase());
      return matchMuscle && matchQuery;
    });
  }, [filter, query]);

  return (
    <div>
      <Section
        eyebrow="Bibliothèque d'exercices"
        title={<>Clique un muscle, <span className="gradient-text">trouve ton exo</span></>}
        subtitle="Plus de 20 exercices maison avec vidéos, conseils, erreurs à éviter. Tout en français."
      >
        <div className="grid lg:grid-cols-[380px_1fr] gap-8">
          {/* 3D body viewer */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 bg-ink-800">
              <BodyViewer3D
                onSelect={(z) => {
                  if (z) setFilter(z as MuscleGroup);
                }}
                highlight={filter === 'tous' ? null : (filter as never)}
              />
            </div>
            <div className="text-xs text-white/50 text-center">
              Clique un muscle sur le mannequin 3D, ou utilise les filtres →
            </div>
          </div>

          <div>
            {/* Search */}
            <div className="relative mb-5">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un exercice (ex: gainage, corde...)"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition"
              />
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    filter === f.key
                      ? 'bg-gradient-to-br from-brand-400 to-brand-600 shadow-md shadow-brand-600/30'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="card text-center py-12 text-white/50">
                Aucun exercice trouvé.
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {filtered.map((ex, i) => (
                  <ExerciseCard key={ex.id} exercise={ex} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}
