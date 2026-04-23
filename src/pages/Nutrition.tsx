import { motion } from 'framer-motion';
import { NUTRITION_TIPS } from '@/data/program';
import { Section } from '@/components/Section';
import { Apple, Beef, Coffee, Salad } from 'lucide-react';

const MEAL_EXAMPLES = [
  {
    title: 'Petit-déjeuner type',
    items: [
      '3 œufs brouillés',
      '30 g de flocons d\'avoine avec fruits rouges',
      'Café / thé sans sucre',
      '1 grand verre d\'eau',
    ],
    kcal: '~450 kcal',
    icon: <Coffee />,
  },
  {
    title: 'Déjeuner équilibré',
    items: [
      '150 g de poulet / poisson',
      '150 g de riz complet OU patate douce',
      'Salade verte + légumes vapeur (à volonté)',
      '1 c.à.s d\'huile d\'olive',
    ],
    kcal: '~600 kcal',
    icon: <Salad />,
  },
  {
    title: 'Collation (optionnelle)',
    items: [
      '1 fromage blanc 0% + miel',
      'OU 1 poignée d\'amandes + 1 pomme',
      'OU 30 g de jambon + pain complet',
    ],
    kcal: '~200 kcal',
    icon: <Apple />,
  },
  {
    title: 'Dîner léger',
    items: [
      '150 g de saumon / œufs / steak',
      'Légumes cuits (haricots, brocoli, courgettes)',
      'Petite portion de féculents si sport le soir',
      'Tisane au coucher',
    ],
    kcal: '~500 kcal',
    icon: <Beef />,
  },
];

export default function Nutrition() {
  return (
    <div>
      <Section
        eyebrow="Ce qu'il faut savoir"
        title={<>80% du résultat <span className="gradient-text">se joue en cuisine</span></>}
        subtitle="Pas besoin de régime magique. 8 règles simples que tu appliques tous les jours = perte de gras garantie."
      >
        <div className="grid md:grid-cols-2 gap-4">
          {NUTRITION_TIPS.map((tip, i) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card hover:bg-white/[0.08] transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl shrink-0">{tip.icon}</div>
                <div>
                  <h3 className="heading text-lg mb-1">{tip.title}</h3>
                  <p className="text-sm text-white/70">{tip.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Ta journée type"
        title="Exemple de repas pour toi (1m95, ~90 kg, objectif perte)"
        subtitle="~1900 kcal / jour. Adapte les portions. L'idée = s'en inspirer, pas reproduire à la lettre."
      >
        <div className="grid md:grid-cols-2 gap-4">
          {MEAL_EXAMPLES.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 grid place-items-center text-brand-400">
                  {m.icon}
                </div>
                <h3 className="heading text-lg">{m.title}</h3>
                <span className="ml-auto chip text-xs">{m.kcal}</span>
              </div>
              <ul className="space-y-2">
                {m.items.map((it) => (
                  <li key={it} className="text-sm text-white/80 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-2 shrink-0" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Le mental > tout"
        title="Le vrai secret : la constance"
      >
        <div className="card max-w-3xl text-white/80 space-y-4">
          <p>
            Tu ne vas <strong>pas</strong> avoir des abdos en 15 jours. Personne. Compte plutôt
            <strong className="text-brand-400"> 3 à 4 mois</strong> pour voir un vrai changement
            sur le ventre, et <strong className="text-brand-400">6 à 12 mois</strong> pour
            transformer ton corps en profondeur.
          </p>
          <p>
            La bonne nouvelle : <strong>dès la 2e semaine</strong>, tu vas sentir que tes vêtements
            serrent moins, que tu as plus d'énergie, que tu dors mieux. Et c'est ça qui te fera
            continuer.
          </p>
          <p>
            Ne compte pas les kilos tous les jours. <strong>Une fois par semaine</strong>, le matin
            à jeun, après être allé aux toilettes. Et note-le sur la page "Ma progression".
          </p>
          <p className="text-brand-400 font-semibold text-lg">
            Ce qui se mesure progresse. Ce qui se suit se transforme.
          </p>
        </div>
      </Section>
    </div>
  );
}
