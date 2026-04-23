import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SessionLog, WeightLog, UserProfile, Badge } from '@/lib/types';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Luca',
  heightCm: 195,
  startWeightKg: 90,
  targetWeightKg: 82,
  goals: ['Perdre le ventre', 'Abdos visibles', 'Muscler bras', 'Renforcer dos'],
  equipment: ['haltères', 'corde à sauter', 'chaise', 'aucun'],
};

const DEFAULT_BADGES: Badge[] = [
  { id: 'first-workout', name: 'Premier pas', description: 'Termine ta première séance', icon: '🏁' },
  { id: 'streak-3', name: 'Régulier', description: "3 jours d'entraînement", icon: '🔥' },
  { id: 'streak-7', name: 'Une semaine forte', description: '7 jours dans le mois', icon: '⚡' },
  { id: 'streak-14', name: 'Habitué', description: '14 jours dans le mois', icon: '💪' },
  { id: 'first-kg', name: '-1 kg', description: 'Perdu 1 kg depuis le départ', icon: '📉' },
  { id: 'three-kg', name: '-3 kg', description: 'Perdu 3 kg depuis le départ', icon: '🎯' },
  { id: 'week1-done', name: 'Semaine 1 validée', description: "Toutes les séances de la semaine 1", icon: '✅' },
  { id: 'month-done', name: 'Mois 1 validé', description: 'Programme de 4 semaines terminé', icon: '🏆' },
];

interface ProgressState {
  profile: UserProfile;
  sessions: SessionLog[];
  weights: WeightLog[];
  badges: Badge[];
  currentWeek: number;
  currentDay: number;

  setProfile: (profile: Partial<UserProfile>) => void;
  addSession: (session: Omit<SessionLog, 'id'>) => void;
  addWeight: (weight: Omit<WeightLog, 'id'>) => void;
  removeSession: (id: string) => void;
  removeWeight: (id: string) => void;
  setCurrentDay: (week: number, day: number) => void;
  advanceDay: () => void;
  resetAll: () => void;
}

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function checkBadges(state: ProgressState): Badge[] {
  const updated = state.badges.map((b) => ({ ...b }));
  const unlock = (id: string) => {
    const badge = updated.find((b) => b.id === id);
    if (badge && !badge.unlockedAt) badge.unlockedAt = new Date().toISOString();
  };

  if (state.sessions.length >= 1) unlock('first-workout');
  if (state.sessions.length >= 3) unlock('streak-3');
  if (state.sessions.length >= 7) unlock('streak-7');
  if (state.sessions.length >= 14) unlock('streak-14');

  if (state.weights.length >= 2) {
    const sorted = [...state.weights].sort((a, b) => a.date.localeCompare(b.date));
    const diff = sorted[0].weight - sorted[sorted.length - 1].weight;
    if (diff >= 1) unlock('first-kg');
    if (diff >= 3) unlock('three-kg');
  }

  const week1Sessions = state.sessions.filter((s) => s.weekNumber === 1).length;
  if (week1Sessions >= 4) unlock('week1-done');

  const total = state.sessions.length;
  if (total >= 16) unlock('month-done');

  return updated;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      profile: DEFAULT_PROFILE,
      sessions: [],
      weights: [{ id: uid(), date: new Date().toISOString().slice(0, 10), weight: 90 }],
      badges: DEFAULT_BADGES,
      currentWeek: 1,
      currentDay: 1,

      setProfile: (profile) =>
        set((s) => ({ profile: { ...s.profile, ...profile } })),

      addSession: (session) =>
        set((s) => {
          const next = { ...s, sessions: [...s.sessions, { ...session, id: uid() }] };
          return { ...next, badges: checkBadges(next) };
        }),

      addWeight: (weight) =>
        set((s) => {
          const next = { ...s, weights: [...s.weights, { ...weight, id: uid() }] };
          return { ...next, badges: checkBadges(next) };
        }),

      removeSession: (id) => set((s) => ({ sessions: s.sessions.filter((x) => x.id !== id) })),
      removeWeight: (id) => set((s) => ({ weights: s.weights.filter((x) => x.id !== id) })),

      setCurrentDay: (week, day) => set({ currentWeek: week, currentDay: day }),

      advanceDay: () => {
        const { currentWeek, currentDay } = get();
        if (currentDay < 4) set({ currentDay: currentDay + 1 });
        else if (currentWeek < 4) set({ currentWeek: currentWeek + 1, currentDay: 1 });
      },

      resetAll: () =>
        set({
          profile: DEFAULT_PROFILE,
          sessions: [],
          weights: [{ id: uid(), date: new Date().toISOString().slice(0, 10), weight: 90 }],
          badges: DEFAULT_BADGES,
          currentWeek: 1,
          currentDay: 1,
        }),
    }),
    {
      name: 'forge-progress-v1',
    },
  ),
);
