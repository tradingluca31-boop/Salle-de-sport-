import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function Section({ eyebrow, title, subtitle, children, className = '' }: Props) {
  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className="mb-10 max-w-3xl"
      >
        {eyebrow && (
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand-400 font-semibold mb-4">
            <span className="w-8 h-px bg-brand-400" />
            {eyebrow}
          </div>
        )}
        <h2 className="heading text-3xl sm:text-5xl leading-tight mb-4">{title}</h2>
        {subtitle && <p className="text-white/60 text-lg">{subtitle}</p>}
      </motion.div>
      {children}
    </section>
  );
}
