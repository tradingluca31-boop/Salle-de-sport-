import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Flame, Award, TrendingDown, Target, Calendar } from 'lucide-react';
import { Section } from '@/components/Section';
import { useProgress } from '@/store/useProgress';

export default function Progression() {
  const { profile, weights, sessions, badges, addWeight, removeWeight, resetAll } = useProgress();
  const [weightInput, setWeightInput] = useState('');
  const [waistInput, setWaistInput] = useState('');

  const sortedWeights = useMemo(
    () => [...weights].sort((a, b) => a.date.localeCompare(b.date)),
    [weights],
  );

  const currentKg = sortedWeights[sortedWeights.length - 1]?.weight ?? profile.startWeightKg;
  const startKg = sortedWeights[0]?.weight ?? profile.startWeightKg;
  const kgLost = startKg - currentKg;
  const kgToGoal = currentKg - profile.targetWeightKg;
  const progressPct = Math.min(100, Math.max(0, (kgLost / (startKg - profile.targetWeightKg)) * 100));

  const streak = useMemo(() => computeStreak(sessions), [sessions]);
  const unlockedBadges = badges.filter((b) => b.unlockedAt);

  const addW = () => {
    const w = parseFloat(weightInput.replace(',', '.'));
    if (!w || w < 30 || w > 300) return;
    addWeight({
      date: new Date().toISOString().slice(0, 10),
      weight: w,
      waistCm: waistInput ? parseFloat(waistInput.replace(',', '.')) : undefined,
    });
    setWeightInput('');
    setWaistInput('');
  };

  return (
    <div>
      <Section
        eyebrow="Ma progression"
        title={<>Toi avant / toi <span className="gradient-text">maintenant</span></>}
        subtitle="Chaque séance, chaque kilo, chaque badge. C'est ça qui te montre que ça marche."
      >
        {/* OVERVIEW */}
        <div className="grid md:grid-cols-4 gap-4 mb-10">
          <StatBig
            icon={<Flame />}
            label="Séances faites"
            value={sessions.length}
            accent="Continue !"
          />
          <StatBig
            icon={<TrendingDown />}
            label="Poids perdu"
            value={`${kgLost.toFixed(1)} kg`}
            accent={`Plus que ${Math.max(0, kgToGoal).toFixed(1)} kg`}
          />
          <StatBig
            icon={<Calendar />}
            label="Streak"
            value={`${streak} j`}
            accent="Ne casse pas la chaîne"
          />
          <StatBig
            icon={<Award />}
            label="Badges"
            value={`${unlockedBadges.length} / ${badges.length}`}
            accent="Débloque-les tous"
          />
        </div>

        {/* PROGRESS BAR POIDS */}
        <div className="card mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs text-brand-400 font-semibold uppercase mb-1">Objectif poids</div>
              <div className="heading text-2xl">
                {currentKg} kg <span className="text-white/40 text-lg">→ {profile.targetWeightKg} kg</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-white/50">Progression</div>
              <div className="heading text-2xl gradient-text">{progressPct.toFixed(0)}%</div>
            </div>
          </div>
          <div className="h-3 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.8 }}
              className="h-full bg-gradient-to-r from-brand-400 to-brand-600"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-6">
          {/* COURBE POIDS */}
          <div className="card">
            <h3 className="heading text-xl mb-4">Courbe de poids</h3>
            <WeightChart weights={sortedWeights} />
            {sortedWeights.length > 0 && (
              <div className="mt-6 border-t border-white/5 pt-4 space-y-2 max-h-60 overflow-y-auto">
                {[...sortedWeights].reverse().map((w) => (
                  <div key={w.id} className="flex items-center justify-between text-sm">
                    <span className="text-white/60">{formatDate(w.date)}</span>
                    <span className="font-semibold">{w.weight} kg</span>
                    {w.waistCm && (
                      <span className="text-white/60">tour de taille : {w.waistCm} cm</span>
                    )}
                    <button
                      onClick={() => removeWeight(w.id)}
                      className="text-white/30 hover:text-red-400"
                      aria-label="Supprimer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AJOUT POIDS */}
          <aside className="space-y-4">
            <div className="card">
              <h3 className="heading text-lg mb-4">Ajouter une pesée</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-white/50 mb-1 block">Poids (kg)</label>
                  <input
                    type="number"
                    inputMode="decimal"
                    value={weightInput}
                    onChange={(e) => setWeightInput(e.target.value)}
                    placeholder="Ex: 89.5"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1 block">Tour de taille (cm, optionnel)</label>
                  <input
                    type="number"
                    inputMode="decimal"
                    value={waistInput}
                    onChange={(e) => setWaistInput(e.target.value)}
                    placeholder="Ex: 95"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
                <button onClick={addW} className="btn-primary w-full">
                  <Plus size={16} /> Enregistrer
                </button>
                <p className="text-xs text-white/40">
                  Conseil : pèse-toi 1×/semaine, le matin à jeun, toujours le même jour.
                </p>
              </div>
            </div>

            <div className="card">
              <h3 className="heading text-lg mb-2">Ton objectif</h3>
              <div className="flex items-center gap-2 mb-2">
                <Target className="text-brand-400" size={16} />
                <span className="text-white/80">
                  {profile.targetWeightKg} kg (−{(startKg - profile.targetWeightKg).toFixed(0)} kg au départ)
                </span>
              </div>
              <p className="text-xs text-white/50">
                Perte saine : 0,5 à 1 kg / semaine max. Plus vite = tu reprends tout.
              </p>
            </div>
          </aside>
        </div>

        {/* BADGES */}
        <div className="mt-10">
          <h3 className="heading text-2xl mb-4">Mes badges</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {badges.map((b) => (
              <div
                key={b.id}
                className={`card relative overflow-hidden ${
                  b.unlockedAt ? '' : 'opacity-40 grayscale'
                }`}
              >
                <div className="text-4xl mb-2">{b.icon}</div>
                <div className="heading text-base mb-1">{b.name}</div>
                <p className="text-xs text-white/60">{b.description}</p>
                {b.unlockedAt && (
                  <span className="absolute top-2 right-2 chip text-[10px] bg-brand-500/20 border-brand-500/30">
                    débloqué
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-end">
          <button
            onClick={() => {
              if (confirm('Remettre à zéro toutes les données ?')) resetAll();
            }}
            className="text-xs text-white/40 hover:text-red-400"
          >
            Tout remettre à zéro
          </button>
        </div>
      </Section>
    </div>
  );
}

function StatBig({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  accent?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 grid place-items-center text-brand-400">
          {icon}
        </div>
        <span className="text-xs text-white/50 uppercase tracking-wider">{label}</span>
      </div>
      <div className="heading text-3xl mb-1">{value}</div>
      {accent && <div className="text-xs text-white/50">{accent}</div>}
    </motion.div>
  );
}

function WeightChart({ weights }: { weights: { date: string; weight: number }[] }) {
  if (weights.length === 0) {
    return <div className="text-white/40 text-sm text-center py-12">Aucune pesée enregistrée.</div>;
  }
  const min = Math.min(...weights.map((w) => w.weight)) - 2;
  const max = Math.max(...weights.map((w) => w.weight)) + 2;
  const w = 600;
  const h = 200;
  const pad = 30;

  const points = weights.map((wt, i) => {
    const x = pad + (i * (w - pad * 2)) / Math.max(1, weights.length - 1);
    const y = h - pad - ((wt.weight - min) / (max - min)) * (h - pad * 2);
    return { x, y, ...wt };
  });

  const path = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(' ');
  const area = `${path} L ${points[points.length - 1].x} ${h - pad} L ${pad} ${h - pad} Z`;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
        <defs>
          <linearGradient id="g-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Axes H */}
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1={pad}
            y1={pad + (i * (h - pad * 2)) / 3}
            x2={w - pad}
            y2={pad + (i * (h - pad * 2)) / 3}
            stroke="rgba(255,255,255,0.05)"
          />
        ))}
        <path d={area} fill="url(#g-area)" />
        <path d={path} stroke="#f97316" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {points.map((p) => (
          <g key={p.date}>
            <circle cx={p.x} cy={p.y} r="5" fill="#f97316" stroke="#0a0a0b" strokeWidth="2" />
          </g>
        ))}
        {/* Y labels */}
        <text x={5} y={pad + 4} fill="rgba(255,255,255,0.4)" fontSize="11">
          {max.toFixed(0)}
        </text>
        <text x={5} y={h - pad + 4} fill="rgba(255,255,255,0.4)" fontSize="11">
          {min.toFixed(0)}
        </text>
      </svg>
    </div>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
}

function computeStreak(sessions: { date: string }[]): number {
  if (sessions.length === 0) return 0;
  const days = Array.from(
    new Set(sessions.map((s) => new Date(s.date).toISOString().slice(0, 10))),
  ).sort((a, b) => b.localeCompare(a));
  let streak = 0;
  const today = new Date().toISOString().slice(0, 10);
  let cursor = new Date(today);
  for (const d of days) {
    const c = cursor.toISOString().slice(0, 10);
    if (d === c) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      const daysDiff = Math.abs(
        (new Date(c).getTime() - new Date(d).getTime()) / 86400000,
      );
      if (streak === 0 && daysDiff <= 1) {
        streak += 1;
        cursor = new Date(d);
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
  }
  return streak;
}
