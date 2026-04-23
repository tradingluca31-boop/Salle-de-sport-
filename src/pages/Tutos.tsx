import { Section } from '@/components/Section';
import { VideoPlayer } from '@/components/VideoPlayer';
import { EXERCISES } from '@/data/exercises';
import { ExternalLink, Youtube, BookOpen, Sparkles } from 'lucide-react';

const FRENCH_CHANNELS = [
  {
    name: 'Tibo InShape',
    url: 'https://www.youtube.com/@TiboInShape',
    desc: 'Le plus populaire en France. Programmes maison, motivation à fond, accessible débutant.',
  },
  {
    name: 'Jeff Seid Training FR / Simon',
    url: 'https://www.youtube.com/@simonsaysfit',
    desc: 'Conseils techniques précis. Super pour comprendre POURQUOI on fait les mouvements.',
  },
  {
    name: 'All Musculation',
    url: 'https://www.youtube.com/@AllMusculation',
    desc: 'Base de données énorme. Un exo = une vidéo claire avec la bonne technique.',
  },
  {
    name: 'Major Mouvement',
    url: 'https://www.youtube.com/@MajorMouvement',
    desc: "Kiné-coach. Prévention des blessures, technique parfaite. Prioritaire pour toi quand tu débutes.",
  },
  {
    name: 'Tim Fit',
    url: 'https://www.youtube.com/@TimFitness',
    desc: 'Programmes courts à la maison, sans matos ou avec haltères. Parfait pour ton setup.',
  },
  {
    name: 'Sissy Mua',
    url: 'https://www.youtube.com/@SissyMua',
    desc: 'Séances HIIT efficaces, beaucoup d\'abdos / cardio. Énergie folle pour se motiver.',
  },
];

const REFERENCES = [
  {
    name: 'Espace Musculation',
    url: 'https://www.espace-musculation.com/exercices/',
    desc: 'LA base de données francophone. Schémas anatomiques, explications techniques, variantes.',
  },
  {
    name: 'Superprof - Fiches exos',
    url: 'https://www.superprof.fr/blog/sport/',
    desc: 'Articles pédagogiques, conseils nutrition, plans débutants.',
  },
  {
    name: 'Fit&Shape',
    url: 'https://fitnshape.fr/',
    desc: 'Programmes, articles, conseils nutrition pensés pour les débutants francophones.',
  },
];

export default function Tutos() {
  const withVideo = EXERCISES.filter((e) => e.videoUrl);

  return (
    <div>
      <Section
        eyebrow="Tu regardes, tu comprends, tu fais"
        title={<>Une vidéo pour <span className="gradient-text">chaque mouvement</span></>}
        subtitle="Sélection de démos courtes et claires pour apprendre la bonne technique. Regarde 1 fois, refais pour valider."
      >
        <div className="grid md:grid-cols-2 gap-6">
          {withVideo.slice(0, 6).map((ex) => (
            <div key={ex.id} className="card">
              <div className="mb-4">
                <VideoPlayer url={ex.videoUrl!} title={ex.name} />
              </div>
              <h3 className="heading text-xl mb-2">{ex.name}</h3>
              <p className="text-sm text-white/60 line-clamp-2">{ex.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Pour aller plus loin"
        title="Les meilleures chaînes YouTube francophones"
        subtitle="Sélection de coachs français reconnus. Clique et abonne-toi à 2-3 chaînes."
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FRENCH_CHANNELS.map((c) => (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="card hover:bg-white/[0.08] transition-all group block"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 grid place-items-center text-red-400 shrink-0">
                  <Youtube size={18} />
                </div>
                <div>
                  <div className="heading text-lg group-hover:text-brand-400 transition-colors">
                    {c.name}
                  </div>
                  <div className="text-xs text-white/40 mt-0.5">Chaîne YouTube FR</div>
                </div>
              </div>
              <p className="text-sm text-white/70">{c.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs text-brand-400">
                Voir la chaîne <ExternalLink size={11} />
              </span>
            </a>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Sites de référence"
        title="Bibliothèques d'exercices en français"
        subtitle="Quand tu veux approfondir un muscle ou un mouvement précis."
      >
        <div className="grid md:grid-cols-3 gap-4">
          {REFERENCES.map((r) => (
            <a
              key={r.name}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="card hover:bg-white/[0.08] transition-all group block"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 grid place-items-center text-brand-400 shrink-0">
                  <BookOpen size={18} />
                </div>
                <div>
                  <div className="heading text-lg group-hover:text-brand-400 transition-colors">
                    {r.name}
                  </div>
                </div>
              </div>
              <p className="text-sm text-white/70">{r.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs text-brand-400">
                Visiter <ExternalLink size={11} />
              </span>
            </a>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Bon à savoir"
        title="Quand tu ne comprends pas un exercice…"
      >
        <div className="card max-w-3xl">
          <div className="flex items-start gap-3 mb-4">
            <Sparkles className="text-brand-400 shrink-0 mt-1" size={20} />
            <p className="text-white/80">
              Règle d'or : <strong>ne force jamais un mouvement que tu ne comprends pas</strong>.
              Ouvre la fiche, regarde la vidéo, fais 2-3 reps à vide devant un miroir, puis commence
              avec peu de poids / peu de reps. La technique bat toujours la charge.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Sparkles className="text-brand-400 shrink-0 mt-1" size={20} />
            <p className="text-white/80">
              Si une douleur apparaît <em>dans une articulation</em> (genou, épaule, poignet),
              STOP. Une courbature musculaire, c'est normal. Une douleur articulaire, non.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
