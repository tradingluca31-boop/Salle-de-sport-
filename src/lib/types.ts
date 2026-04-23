export type MuscleGroup = 'ventre' | 'bras' | 'dos' | 'cardio' | 'jambes' | 'full-body';

export type Difficulty = 'débutant' | 'intermédiaire' | 'avancé';

export type Equipment = 'aucun' | 'haltères' | 'corde à sauter' | 'chaise' | 'mur';

export interface Exercise {
  id: string;
  name: string;
  muscles: MuscleGroup[];
  difficulty: Difficulty;
  equipment: Equipment[];
  sets: number;
  reps: string;
  rest: string;
  description: string;
  tips: string[];
  mistakes: string[];
  astuces: string[];
  videoUrl?: string;
  image?: string;
}

export type AstuceCategory = 'sport' | 'nutrition' | 'motivation' | 'sommeil' | 'récupération' | 'mental';

export interface Astuce {
  id: string;
  category: AstuceCategory;
  title: string;
  short: string;
  body: string;
  source?: string;
  sourceUrl?: string;
  relatedExerciseId?: string;
  icon: string;
}

export interface WorkoutDay {
  day: number;
  name: string;
  focus: string;
  duration: string;
  warmup: string[];
  exercises: string[];
  cooldown: string[];
  caloriesEstimate: number;
}

export interface WeekProgram {
  week: number;
  title: string;
  goal: string;
  days: WorkoutDay[];
}

export interface SessionLog {
  id: string;
  date: string;
  weekNumber: number;
  dayNumber: number;
  duration: number;
  exercisesCompleted: string[];
  notes?: string;
  mood: 1 | 2 | 3 | 4 | 5;
}

export interface WeightLog {
  id: string;
  date: string;
  weight: number;
  waistCm?: number;
  note?: string;
}

export interface UserProfile {
  name: string;
  heightCm: number;
  startWeightKg: number;
  targetWeightKg: number;
  goals: string[];
  equipment: Equipment[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}
