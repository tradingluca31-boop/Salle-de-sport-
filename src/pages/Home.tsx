import { Link } from 'react-router-dom';
import { ArrowRight, Play, Target, TrendingDown, Award, Video, Dumbbell, HeartPulse } from 'lucide-react';
import { motion } from 'framer-motion';
import { Hero3D } from '@/components/Hero3D';
import { Section } from '@/components/Section';
import { useProgress } from '@/store/useProgress';
import { PROGRAM, MOTIVATION_QUOTES } from '@/data/program';

export default function Home() {
  const { profile, sessions, weights, badges } = useProgress();
  const startKg = weights[0]?.weight ?? profile.startWeightKg;
  const currentKg = weights[weights.length - 1]?.weight ?? startKg;
  const kgLost = Math.max(0, startKg - currentKg);
  const unlocked = badges.filter((b) => b.unlockedAt).length;
  const totalSessions = sessions.length;

  const quote = MOTIVATION_QUOTES[new Date().getDate() % MOTIVATION_QUOTES.length];

  return (
    <div>
      {/* ===================== HERO ===================== */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden noise">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink-900/50 to-ink-900" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-brand-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-brand-400/10 blur-3xl" />

        {/* Canvas 3D en fond */}
        <div className="absolute inset-0 opacity-80">
          <Hero3D />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="chip mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              Programme 4 semaines — prêt à démarrer
            </span>
            <h1 className="heading text-5xl sm:text-7xl leading-[0.95] mb-6">
              <span className="block">Construis</span>
              <span className="block gradient-text">ton corps</span>
              <span className="block">à partir de zéro.</span>
            </h1>
            <p className="text-lg text-white/70 max-w-lg mb-8">
              Pas de salle, pas d'excuses. Un programme simple, progressif, visuel. Tu suis,
              tu coches, tu transformes ton corps. 4 séances par semaine, 30 minutes chacune.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/programme" className="btn-primary">
                Commencer la séance du jour
                <ArrowRight size={18} />
              </Link>
              <Link to="/tutos" className="btn-ghost">
                <Play size={16} /> Voir les tutos
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              <Stat label="Séances" value={totalSessions} />
              <Stat label="Poids perdu" value={`${kgLost.toFixed(1)} kg`} />
              <Stat label="Badges" value={`${unlocked}/${badges.length}`} />
            </div>
          </motion.div>

          <div className="hidden md:block h-[500px]" aria-hidden />
        </div>

        <div className="absolute bottom-6 left-0 right-0 flex justify-center">
          <div className="chip text-[11px]">Fais défiler ↓</div>
        </div>
      </section>

      {/* ===================== BLOC PERSONNALISÉ ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="rounded-3xl glass-strong p-8 sm:p-12 spotlight noise relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <div className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">
                Ton profil
              </div>
              <h2 className="heading text-3xl sm:text-4xl mb-4">
                Salut {profile.name} — 1m95 / {currentKg} kg
              </h2>
              <p className="text-white/70 mb-6 max-w-2xl">
                Ton programme est calibré pour toi : perdre le ventre, faire ressortir tes abdos,
                muscler bras et dos. Matériel limité, pas grave : 90% du résultat = régularité.
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.goals.map((g) => (
                  <span key={g} className="chip text-sm">
                    <Target size={12} /> {g}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-3 md:flex-col">
              <Link to="/programme" className="btn-primary whitespace-nowrap">
                Ma semaine
              </Link>
              <Link to="/progression" className="btn-ghost whitespace-nowrap">
                Mon suivi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== PILIERS ===================== */}
      <Section
        eyebrow="Comment on va faire"
        title={
          <>
            Les 4 piliers qui vont te <span className="gradient-text">transformer</span>
          </>
        }
        subtitle="Simple, efficace, scientifiquement validé. Pas de magie, juste la bonne méthode."
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Pillar icon={<Dumbbell />} title="Muscu ciblée" text="Bras, dos, abdos — 3 séances/sem pour bâtir du muscle et brûler du gras au repos." />
          <Pillar icon={<HeartPulse />} title="Cardio malin" text="Corde à sauter + HIIT : 10 min = 30 min de footing. Le brûleur ultime pour le ventre." />
          <Pillar icon={<TrendingDown />} title="Déficit modéré" text="Manger mieux, pas moins. 8 règles simples dans l'onglet Nutrition." />
          <Pillar icon={<Award />} title="Suivi & streak" text="Tu coches, tu pèses, tu progresses. Badges, courbes, streak pour te motiver." />
        </div>
      </Section>

      {/* ===================== PROGRAMME APERÇU ===================== */}
      <Section
        eyebrow="Ton programme"
        title="Semaine 1 — jour 1. On commence doucement."
        subtitle="Chaque séance est détaillée avec échauffement, exos, vidéos, minuteur, récupération."
      >
        <div className="grid md:grid-cols-4 gap-4">
          {PROGRAM[0].days.map((day) => (
            <Link
              key={day.day}
              to="/programme"
              className="card group hover:bg-white/[0.08] transition-all"
            >
              <div className="text-xs text-brand-400 font-semibold mb-1">Jour {day.day}</div>
              <h3 className="heading text-lg mb-2 group-hover:text-brand-400 transition-colors">
                {day.name.split(' — ')[1]}
              </h3>
              <div className="text-sm text-white/60 mb-4">{day.focus}</div>
              <div className="flex items-center justify-between text-xs text-white/50">
                <span>{day.duration}</span>
                <span>{day.caloriesEstimate} kcal</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link to="/programme" className="btn-primary">
            Voir le programme complet <ArrowRight size={16} />
          </Link>
        </div>
      </Section>

      {/* ===================== TUTOS ===================== */}
      <Section
        eyebrow="Apprends en regardant"
        title="Des tutos vidéos pour chaque mouvement"
        subtitle="Tu ne connais pas un exercice ? Ouvre sa fiche : vidéo, conseils, erreurs fréquentes."
      >
        <div className="grid md:grid-cols-3 gap-4">
          <Link to="/tutos" className="card group hover:bg-white/[0.08]">
            <Video className="text-brand-400 mb-3" />
            <h3 className="heading text-lg mb-2">Bibliothèque de tutos</h3>
            <p className="text-sm text-white/60">
              Plus de 20 vidéos : gainage, pompes, corde à sauter, haltères… Tout en français.
            </p>
          </Link>
          <Link to="/exercices" className="card group hover:bg-white/[0.08]">
            <Dumbbell className="text-brand-400 mb-3" />
            <h3 className="heading text-lg mb-2">Fiches exercices</h3>
            <p className="text-sm text-white/60">
              Muscles ciblés, reps, conseils, erreurs à éviter. Clique, lis, fais.
            </p>
          </Link>
          <Link to="/nutrition" className="card group hover:bg-white/[0.08]">
            <HeartPulse className="text-brand-400 mb-3" />
            <h3 className="heading text-lg mb-2">8 règles nutrition</h3>
            <p className="text-sm text-white/60">
              Pas de régime. Juste 8 habitudes simples qui font 80% du résultat.
            </p>
          </Link>
        </div>
      </Section>

      {/* ===================== CITATION ===================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 my-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 p-10 text-center glass"
        >
          <div className="text-6xl mb-4">"</div>
          <blockquote className="heading text-2xl sm:text-3xl mb-4 max-w-2xl mx-auto">
            {quote.text}
          </blockquote>
          <div className="text-white/50 text-sm">— {quote.author}</div>
        </motion.div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="glass rounded-xl px-4 py-3">
      <div className="text-xs text-white/50 uppercase tracking-wider mb-1">{label}</div>
      <div className="heading text-2xl">{value}</div>
    </div>
  );
}

function Pillar({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card hover:bg-white/[0.08] transition-all"
    >
      <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 grid place-items-center text-brand-400 mb-4">
        {icon}
      </div>
      <h3 className="heading text-lg mb-2">{title}</h3>
      <p className="text-sm text-white/60">{text}</p>
    </motion.div>
  );
}
