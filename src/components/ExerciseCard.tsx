import { Link } from 'react-router-dom';
import { Play, Dumbbell } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Exercise } from '@/lib/types';

export function ExerciseCard({ exercise, index = 0 }: { exercise: Exercise; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        to={`/exercices/${exercise.id}`}
        className="card hover:bg-white/[0.08] transition-all group block h-full"
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex gap-1.5 flex-wrap">
            {exercise.muscles.slice(0, 2).map((m) => (
              <span key={m} className="chip capitalize">
                {m}
              </span>
            ))}
          </div>
          <span className="chip">
            <Dumbbell size={12} /> {exercise.equipment[0]}
          </span>
        </div>
        <h3 className="heading text-xl mb-2 group-hover:text-brand-400 transition-colors">
          {exercise.name}
        </h3>
        <p className="text-sm text-white/60 line-clamp-2 mb-4">{exercise.description}</p>
        <div className="flex items-center justify-between text-sm">
          <div className="flex gap-3 text-white/70">
            <span>{exercise.sets} × {exercise.reps}</span>
            <span className="text-white/40">·</span>
            <span>{exercise.rest}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-brand-400 text-xs font-medium">
            <Play size={12} /> voir
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
