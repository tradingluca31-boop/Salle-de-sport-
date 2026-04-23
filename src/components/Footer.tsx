import { Flame, Github, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/5 bg-ink-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-lg mb-3">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 grid place-items-center">
              <Flame size={18} />
            </span>
            FORGE
          </div>
          <p className="text-sm text-white/60">
            Ton programme de sport sur-mesure. Simple, visuel, progressif. Tu n'as pas besoin d'en savoir
            plus : tu suis, tu coches, tu progresses.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">La philosophie</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li>1 séance = mieux que 0</li>
            <li>La régularité &gt; la perfection</li>
            <li>Commence petit, progresse à ton rythme</li>
            <li>Ce qui se mesure progresse</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Infos</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li>
              <a
                href="https://github.com/tradingluca31-boop/salle-de-sport-"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-brand-400"
              >
                <Github size={14} /> Code source
              </a>
            </li>
            <li>Site 100% statique — aucune donnée envoyée</li>
            <li>Toutes tes données restent sur ton appareil</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-white/40">
        Construit avec <Heart size={12} className="inline text-brand-500" /> · React · Three.js · Tailwind
      </div>
    </footer>
  );
}
