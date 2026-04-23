import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Trophy, Sparkles, Heart, Zap, Check, Lock } from 'lucide-react';
import { Section } from '@/components/Section';
import { useProgress } from '@/store/useProgress';
import { MOTIVATION_QUOTES } from '@/data/program';

const PACT_KEY = 'forge-pact-v1';
const DAILY_CHECK_KEY = 'forge-daily-v1';

interface DailyCheck {
  date: string;
  water: boolean;
  sleep: boolean;
  noSugar: boolean;
  movement: boolean;
}

export default function Motivation() {
  const { sessions, profile } = useProgress();

  // Pacte perso
  const [pactSigned, setPactSigned] = useState<boolean>(() => !!localStorage.getItem(PACT_KEY));
  const [pactName, setPactName] = useState('');
  const [pactReason, setPactReason] = useState('');

  useEffect(() => {
    const raw = localStorage.getItem(PACT_KEY);
    if (raw) {
      try {
        const d = JSON.parse(raw);
        setPactName(d.name ?? '');
        setPactReason(d.reason ?? '');
      } catch {
        /* noop */
      }
    }
  }, []);

  const signPact = () => {
    if (!pactName.trim() || !pactReason.trim()) return;
    localStorage.setItem(
      PACT_KEY,
      JSON.stringify({ name: pactName, reason: pactReason, signedAt: new Date().toISOString() }),
    );
    setPactSigned(true);
  };

  const breakPact = () => {
    if (confirm('Briser le pacte ? Sérieux ?')) {
      localStorage.removeItem(PACT_KEY);
      setPactSigned(false);
      setPactName('');
      setPactReason('');
    }
  };

  // Mini-défis du jour
  const todayKey = new Date().toISOString().slice(0, 10);
  const [daily, setDaily] = useState<DailyCheck>(() => {
    const raw = localStorage.getItem(DAILY_CHECK_KEY);
    if (raw) {
      try {
        const d = JSON.parse(raw) as DailyCheck;
        if (d.date === todayKey) return d;
      } catch {
        /* noop */
      }
    }
    return { date: todayKey, water: false, sleep: false, noSugar: false, movement: false };
  });

  useEffect(() => {
    localStorage.setItem(DAILY_CHECK_KEY, JSON.stringify(daily));
  }, [daily]);

  const toggleDaily = (k: keyof Omit<DailyCheck, 'date'>) =>
    setDaily((d) => ({ ...d, [k]: !d[k] }));

  const dailyCount = Object.entries(daily).filter(([k, v]) => k !== 'date' && v).length;

  // Calendrier 30j
  const calendar = useMemo(() => buildCalendar(sessions), [sessions]);

  // Quote du jour
  const quote = MOTIVATION_QUOTES[new Date().getDate() % MOTIVATION_QUOTES.length];

  const streak = computeStreak(sessions);

  return (
    <div>
      <Section
        eyebrow="Le plus dur, c'est de commencer"
        title={<>Ne casse <span className="gradient-text">jamais</span> la chaîne</>}
        subtitle="Quand tu as envie d'abandonner, viens sur cette page. Elle est faite pour ça."
      >
        {/* STREAK XXL */}
        <div className="card spotlight relative overflow-hidden mb-8">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/20 blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="relative flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-7xl sm:text-8xl"
              >
                🔥
              </motion.div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-xs text-brand-400 font-semibold uppercase mb-1">
                Ton streak
              </div>
              <div className="heading text-5xl sm:text-6xl mb-2">
                {streak} <span className="text-white/40 text-3xl">jour{streak > 1 ? 's' : ''}</span>
              </div>
              <p className="text-white/70 max-w-md">
                {streak === 0
                  ? 'La chaîne commence aujourd\'hui. Fais 1 exo, 5 min, n\'importe quoi.'
                  : streak < 3
                    ? `Tu as ${streak} jour${streak > 1 ? 's' : ''} d'avance sur toi-même. Continue.`
                    : streak < 7
                      ? `Tu entres dans la zone. ${7 - streak} jour${7 - streak > 1 ? 's' : ''} pour le cap d'une semaine.`
                      : `Tu es en feu. Littéralement. Ne t'arrête pas.`}
              </p>
            </div>
          </div>
        </div>

        {/* CALENDRIER "DON'T BREAK THE CHAIN" */}
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="heading text-2xl">30 derniers jours</h3>
              <p className="text-sm text-white/60">
                Chaque carré orange = une séance. Rouge = journée ratée. Fais en sorte que tout soit
                orange.
              </p>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="chip">
                <span className="w-2 h-2 rounded-sm bg-brand-500 inline-block" /> séance
              </span>
              <span className="chip">
                <span className="w-2 h-2 rounded-sm bg-white/10 inline-block" /> repos
              </span>
            </div>
          </div>
          <div className="grid grid-cols-10 sm:grid-cols-15 gap-1.5">
            {calendar.map((c) => (
              <div
                key={c.date}
                title={`${c.date} · ${c.count} séance${c.count > 1 ? 's' : ''}`}
                className={`aspect-square rounded-md ${
                  c.count > 0
                    ? 'bg-brand-500'
                    : c.isFuture
                      ? 'bg-white/[0.03] border border-dashed border-white/10'
                      : 'bg-white/5 border border-white/10'
                } ${c.isToday ? 'ring-2 ring-brand-400' : ''}`}
              />
            ))}
          </div>
        </div>

        {/* PACTE PERSONNEL */}
        <div className="card mb-8 spotlight relative overflow-hidden">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 grid place-items-center text-brand-400 shrink-0">
              <Heart size={18} />
            </div>
            <div>
              <h3 className="heading text-2xl mb-1">Ton pacte personnel</h3>
              <p className="text-sm text-white/60">
                Engage-toi envers toi-même. Écris pourquoi tu fais ça. Relis-le quand tu veux abandonner.
              </p>
            </div>
          </div>

          {!pactSigned ? (
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Ton prénom"
                value={pactName}
                onChange={(e) => setPactName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
              <textarea
                placeholder="POURQUOI tu veux changer ton corps ? (Sois honnête avec toi-même. 2-3 phrases minimum)"
                value={pactReason}
                onChange={(e) => setPactReason(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20 resize-none"
              />
              <button onClick={signPact} disabled={!pactName || !pactReason} className="btn-primary w-full disabled:opacity-50">
                Je signe mon pacte
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-xl bg-gradient-to-br from-brand-500/10 to-brand-600/5 border border-brand-500/30 p-6"
            >
              <div className="flex items-center gap-2 text-xs text-brand-400 mb-4">
                <Check size={14} /> PACTE SIGNÉ
              </div>
              <blockquote className="font-display italic text-xl mb-4 leading-relaxed">
                "{pactReason}"
              </blockquote>
              <div className="text-sm text-white/60">— {pactName}, le jour où ça a changé.</div>
              <button onClick={breakPact} className="text-xs text-white/30 hover:text-red-400 mt-4">
                Briser le pacte
              </button>
            </motion.div>
          )}
        </div>

        {/* MINI-DÉFIS DU JOUR */}
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="heading text-2xl mb-1">Mini-défis du jour</h3>
              <p className="text-sm text-white/60">4 petites victoires en plus de la séance. Cochez au fil de la journée.</p>
            </div>
            <span className="heading text-2xl">
              {dailyCount}<span className="text-white/30 text-base">/4</span>
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <DailyTask
              label="Boire 2L d'eau aujourd'hui"
              done={daily.water}
              onToggle={() => toggleDaily('water')}
              icon="💧"
            />
            <DailyTask
              label="Dormir 7h+ cette nuit"
              done={daily.sleep}
              onToggle={() => toggleDaily('sleep')}
              icon="😴"
            />
            <DailyTask
              label="0 boisson sucrée"
              done={daily.noSugar}
              onToggle={() => toggleDaily('noSugar')}
              icon="🚫"
            />
            <DailyTask
              label="Au moins 5 min de mouvement"
              done={daily.movement}
              onToggle={() => toggleDaily('movement')}
              icon="⚡"
            />
          </div>

          {dailyCount === 4 && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-xl bg-brand-500/10 border border-brand-500/30 p-4 flex items-center gap-3"
            >
              <Sparkles className="text-brand-400" />
              <span className="text-sm">
                Journée parfaite ! 4/4 petites victoires. C'est ça qui forge un nouveau toi.
              </span>
            </motion.div>
          )}
        </div>

        {/* RAISONS DE CONTINUER */}
        <div className="card mb-8">
          <h3 className="heading text-2xl mb-4">Pourquoi tu ne dois pas lâcher</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              '💪 En 2 semaines, tu dors mieux.',
              '🧠 En 3 semaines, ton humeur s\'améliore vraiment.',
              '👕 En 4 semaines, tes vêtements serrent moins.',
              '🦴 En 6 semaines, tes articulations te remercient.',
              '🏃 En 2 mois, tu montes les escaliers sans souffler.',
              '😎 En 3 mois, tu vois le changement dans le miroir.',
              '🔥 En 6 mois, les gens autour remarquent.',
              '🏆 Dans 1 an, tu auras un corps que tu ne reconnaîtras plus.',
            ].map((t) => (
              <div key={t} className="rounded-xl bg-white/5 border border-white/10 p-4 text-sm">
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* SI TU VEUX ABANDONNER */}
        <div className="card border-brand-500/30 bg-brand-500/5 mb-8">
          <div className="flex items-start gap-3">
            <Zap className="text-brand-400 shrink-0 mt-1" />
            <div>
              <h3 className="heading text-xl mb-2">Tu as envie d'abandonner ?</h3>
              <p className="text-white/80 mb-4">
                Voilà ce qu'on fait : <strong className="text-brand-400">fais 5 minutes</strong>. Juste
                5. Corde à sauter, gainage, pompes. Si dans 5 min tu veux vraiment arrêter, arrête.
                Mais dans 95% des cas, quand tu commences, tu finis.
              </p>
              <p className="text-white/60 text-sm">
                L'envie de ne rien faire est un sentiment temporaire. La satisfaction d'avoir fait
                quelque chose dure toute la journée.
              </p>
            </div>
          </div>
        </div>

        {/* CITATION */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 glass p-10 text-center"
        >
          <Trophy className="mx-auto mb-4 text-brand-400" size={32} />
          <blockquote className="heading text-2xl sm:text-3xl mb-4 max-w-2xl mx-auto">
            {quote.text}
          </blockquote>
          <div className="text-white/50 text-sm">— {quote.author}</div>
        </motion.div>
      </Section>
    </div>
  );
}

function DailyTask({
  label,
  done,
  onToggle,
  icon,
}: {
  label: string;
  done: boolean;
  onToggle: () => void;
  icon: string;
}) {
  return (
    <button
      onClick={onToggle}
      className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
        done
          ? 'bg-brand-500/10 border-brand-500/30'
          : 'bg-white/5 border-white/10 hover:bg-white/10'
      }`}
    >
      <span className="text-2xl shrink-0">{icon}</span>
      <span className={`flex-1 ${done ? 'line-through text-white/50' : ''}`}>{label}</span>
      {done ? (
        <Check className="text-brand-400" size={18} />
      ) : (
        <Lock className="text-white/20" size={14} />
      )}
    </button>
  );
}

function buildCalendar(sessions: { date: string }[]) {
  const days: { date: string; count: number; isFuture: boolean; isToday: boolean }[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const count = sessions.filter((s) => s.date.slice(0, 10) === key).length;
    days.push({
      date: key,
      count,
      isFuture: false,
      isToday: i === 0,
    });
  }
  return days;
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
