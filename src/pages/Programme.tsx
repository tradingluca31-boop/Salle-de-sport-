import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Flame, ChevronRight, CheckCircle2, Circle, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROGRAM } from '@/data/program';
import { getExerciseById } from '@/data/exercises';
import { Section } from '@/components/Section';
import { useProgress } from '@/store/useProgress';

export default function Programme() {
  const { currentWeek, currentDay, setCurrentDay, sessions, addSession, advanceDay } = useProgress();
  const [selectedWeek, setSelectedWeek] = useState(currentWeek);
  const [selectedDay, setSelectedDay] = useState(currentDay);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const week = PROGRAM.find((w) => w.week === selectedWeek) ?? PROGRAM[0];
  const day = week.days.find((d) => d.day === selectedDay) ?? week.days[0];

  const isDone = (exId: string) => checked[`${selectedWeek}-${selectedDay}-${exId}`];
  const toggle = (exId: string) =>
    setChecked((c) => ({
      ...c,
      [`${selectedWeek}-${selectedDay}-${exId}`]: !c[`${selectedWeek}-${selectedDay}-${exId}`],
    }));

  const completedCount = day.exercises.filter((id) => isDone(id)).length;
  const allDone = completedCount === day.exercises.length;

  const validateSession = () => {
    addSession({
      date: new Date().toISOString(),
      weekNumber: selectedWeek,
      dayNumber: selectedDay,
      duration: parseInt(day.duration) || 30,
      exercisesCompleted: day.exercises.filter((id) => isDone(id)),
      mood: 4,
    });
    setCurrentDay(selectedWeek, selectedDay);
    advanceDay();
    setChecked({});
  };

  const dayAlreadyDone = sessions.some(
    (s) => s.weekNumber === selectedWeek && s.dayNumber === selectedDay,
  );

  return (
    <div>
      <Section
        eyebrow="Ton programme sur 4 semaines"
        title={<>Progresse semaine après semaine, <span className="gradient-text">sans brûler d'étape</span></>}
        subtitle="Chaque semaine on augmente un peu. Tu suis, tu coches, tu valides la séance."
      >
        {/* SÉLECTEUR SEMAINES */}
        <div className="flex flex-wrap gap-2 mb-8">
          {PROGRAM.map((w) => (
            <button
              key={w.week}
              onClick={() => {
                setSelectedWeek(w.week);
                setSelectedDay(1);
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                selectedWeek === w.week
                  ? 'bg-gradient-to-br from-brand-400 to-brand-600 shadow-lg shadow-brand-600/30'
                  : 'bg-white/5 border border-white/10 hover:bg-white/10'
              }`}
            >
              Semaine {w.week}
            </button>
          ))}
        </div>

        {/* INFO SEMAINE */}
        <motion.div
          key={selectedWeek}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card mb-6"
        >
          <h2 className="heading text-2xl mb-2">{week.title}</h2>
          <p className="text-white/70">{week.goal}</p>
        </motion.div>

        {/* JOURS */}
        <div className="grid md:grid-cols-4 gap-3 mb-8">
          {week.days.map((d) => {
            const doneDay = sessions.some(
              (s) => s.weekNumber === selectedWeek && s.dayNumber === d.day,
            );
            return (
              <button
                key={d.day}
                onClick={() => setSelectedDay(d.day)}
                className={`text-left p-4 rounded-xl transition-all relative ${
                  selectedDay === d.day
                    ? 'bg-white/10 border border-white/20'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
              >
                {doneDay && (
                  <CheckCircle2 className="absolute top-3 right-3 text-brand-400" size={16} />
                )}
                <div className="text-xs text-brand-400 font-semibold mb-1">Jour {d.day}</div>
                <div className="font-semibold mb-2 line-clamp-1">{d.name.split(' — ')[1]}</div>
                <div className="text-xs text-white/60 flex gap-2">
                  <Clock size={12} /> {d.duration}
                  <span className="text-white/30">·</span>
                  <Flame size={12} /> {d.caloriesEstimate}
                </div>
              </button>
            );
          })}
        </div>

        {/* SÉANCE DÉTAILLÉE */}
        <motion.div
          key={`${selectedWeek}-${selectedDay}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-[1fr_340px] gap-6"
        >
          <div className="space-y-6">
            {/* ÉCHAUFFEMENT */}
            <div className="card">
              <div className="text-xs text-brand-400 font-semibold uppercase mb-3">
                Échauffement · 3-5 min
              </div>
              <ul className="space-y-2">
                {day.warmup.map((w) => (
                  <li key={w} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-2 shrink-0" />
                    <span className="text-white/80">{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* EXOS */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs text-brand-400 font-semibold uppercase">Entraînement</div>
                <div className="text-sm text-white/60">
                  {completedCount}/{day.exercises.length} faits
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden mb-5">
                <div
                  className="h-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all"
                  style={{ width: `${(completedCount / day.exercises.length) * 100}%` }}
                />
              </div>
              <div className="space-y-3">
                {day.exercises.map((exId, i) => {
                  const ex = getExerciseById(exId);
                  if (!ex) return null;
                  const done = isDone(exId);
                  return (
                    <div
                      key={`${exId}-${i}`}
                      className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                        done
                          ? 'bg-brand-500/10 border-brand-500/30'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <button onClick={() => toggle(exId)} className="shrink-0" aria-label="Cocher">
                        {done ? (
                          <CheckCircle2 className="text-brand-400" size={24} />
                        ) : (
                          <Circle className="text-white/40" size={24} />
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className={`font-semibold ${done ? 'line-through text-white/50' : ''}`}>
                          {ex.name}
                        </div>
                        <div className="text-sm text-white/60">
                          {ex.sets} × {ex.reps} · repos {ex.rest}
                        </div>
                      </div>
                      <Link
                        to={`/exercices/${ex.id}`}
                        className="btn-ghost py-2 px-3 text-xs"
                        aria-label="Voir l'exercice"
                      >
                        <Play size={12} />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RETOUR AU CALME */}
            <div className="card">
              <div className="text-xs text-brand-400 font-semibold uppercase mb-3">
                Retour au calme · 3 min
              </div>
              <ul className="space-y-2">
                {day.cooldown.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-2 shrink-0" />
                    <span className="text-white/80">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* SIDEBAR */}
          <aside className="space-y-4">
            <div className="card sticky top-20">
              <div className="text-xs text-brand-400 font-semibold uppercase mb-2">Séance du jour</div>
              <div className="heading text-xl mb-4">{day.name}</div>
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="rounded-lg bg-white/5 p-3">
                  <div className="text-xs text-white/50 mb-1">Durée</div>
                  <div className="heading text-lg">{day.duration}</div>
                </div>
                <div className="rounded-lg bg-white/5 p-3">
                  <div className="text-xs text-white/50 mb-1">Calories</div>
                  <div className="heading text-lg">{day.caloriesEstimate}</div>
                </div>
              </div>
              <button
                onClick={validateSession}
                disabled={!allDone || dayAlreadyDone}
                className={`w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {dayAlreadyDone
                  ? '✅ Séance validée'
                  : allDone
                    ? 'Valider ma séance'
                    : `Encore ${day.exercises.length - completedCount} exo(s)`}
              </button>
              {allDone && !dayAlreadyDone && (
                <p className="text-xs text-brand-400 mt-3 text-center">
                  Bravo ! Tu débloques un badge ✨
                </p>
              )}
            </div>

            <div className="card">
              <div className="text-xs text-brand-400 font-semibold uppercase mb-2">Focus</div>
              <div className="text-white/80 capitalize mb-3">{day.focus}</div>
              <Link to="/motivation" className="text-xs text-brand-400 hover:underline inline-flex items-center gap-1">
                Besoin d'un boost ? <ChevronRight size={12} />
              </Link>
            </div>
          </aside>
        </motion.div>
      </Section>
    </div>
  );
}
