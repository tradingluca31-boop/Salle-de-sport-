import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface Props {
  seconds: number;
  label?: string;
  onFinish?: () => void;
}

export function Timer({ seconds, label = 'Repos', onFinish }: Props) {
  const [remaining, setRemaining] = useState(seconds);
  const [running, setRunning] = useState(false);
  const ref = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    ref.current = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          onFinish?.();
          if (typeof window !== 'undefined') {
            try {
              const audio = new Audio(
                'data:audio/wav;base64,UklGRhwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=',
              );
              audio.play().catch(() => {});
            } catch {
              /* noop */
            }
          }
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => {
      if (ref.current) window.clearInterval(ref.current);
    };
  }, [running, onFinish]);

  useEffect(() => setRemaining(seconds), [seconds]);

  const pct = ((seconds - remaining) / seconds) * 100;
  const mm = Math.floor(remaining / 60).toString().padStart(2, '0');
  const ss = (remaining % 60).toString().padStart(2, '0');

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-white/60">{label}</span>
        <span className="text-xs text-white/40">{seconds}s au total</span>
      </div>
      <div className="text-5xl font-display font-bold tabular-nums mb-3">
        {mm}:{ss}
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden mb-4">
        <div
          className="h-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex gap-2">
        <button onClick={() => setRunning(!running)} className="btn-primary flex-1 py-2">
          {running ? <Pause size={16} /> : <Play size={16} />}
          {running ? 'Pause' : 'Démarrer'}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setRemaining(seconds);
          }}
          className="btn-ghost py-2 px-3"
          aria-label="Réinitialiser"
        >
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
}
