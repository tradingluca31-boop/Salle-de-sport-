import type { WeekProgram } from '@/lib/types';

/**
 * Programme 4 semaines personnalisé pour Luca (1m95, 90 kg)
 * Objectifs : perte de gras (ventre) + abdos + bras + dos
 * Fréquence : 4 séances / semaine (3 muscu + 1 cardio pur)
 * Matériel : haltères, corde à sauter, chaise, poids du corps
 */

export const PROGRAM: WeekProgram[] = [
  // ===================== SEMAINE 1 =====================
  {
    week: 1,
    title: 'Semaine 1 — On démarre doucement',
    goal: "Apprendre les mouvements, créer l'habitude. La qualité > la quantité.",
    days: [
      {
        day: 1,
        name: 'Lundi — Cardio & Gainage',
        focus: 'Ventre / Cardio',
        duration: '30 min',
        warmup: [
          '2 min marche sur place',
          '20 rotations des bras',
          '20 rotations du bassin',
          '30 sec de jumping-jack',
        ],
        exercises: ['jump-rope', 'plank', 'crunch', 'mountain-climber', 'dead-bug'],
        cooldown: ['Étirement des mollets 30 sec par jambe', 'Étirement du dos (genoux-poitrine)'],
        caloriesEstimate: 280,
      },
      {
        day: 2,
        name: 'Mercredi — Bras & Dos',
        focus: 'Bras / Dos',
        duration: '35 min',
        warmup: ['3 min corde à sauter', '15 rotations des épaules chaque sens', '10 pompes contre un mur'],
        exercises: ['pushup', 'biceps-curl', 'bent-over-row', 'superman', 'hammer-curl'],
        cooldown: ['Étirement triceps 20 sec par bras', 'Étirement bras au-dessus de la tête'],
        caloriesEstimate: 300,
      },
      {
        day: 3,
        name: 'Vendredi — Full Body Léger',
        focus: 'Full body',
        duration: '30 min',
        warmup: ['2 min marche', 'Jumping-jacks 45 sec', '15 squats lents'],
        exercises: ['squat', 'pushup', 'plank', 'jump-rope', 'bird-dog'],
        cooldown: ['Étirement cuisses', 'Étirement dos', 'Respiration 2 min'],
        caloriesEstimate: 320,
      },
      {
        day: 4,
        name: 'Dimanche — Cardio pur',
        focus: 'Cardio',
        duration: '25 min',
        warmup: ['5 min marche rapide'],
        exercises: ['jump-rope', 'high-knees', 'jumping-jack', 'mountain-climber'],
        cooldown: ['Marche 5 min pour redescendre', "Étirements complets 5 min"],
        caloriesEstimate: 350,
      },
    ],
  },

  // ===================== SEMAINE 2 =====================
  {
    week: 2,
    title: 'Semaine 2 — On augmente le volume',
    goal: 'Ajouter 1 série et/ou quelques répétitions. Ton corps commence à comprendre.',
    days: [
      {
        day: 1,
        name: 'Lundi — Ventre & Cardio',
        focus: 'Ventre / Cardio',
        duration: '35 min',
        warmup: ['3 min corde à sauter', '20 rotations bassin'],
        exercises: ['jump-rope', 'plank', 'leg-raise', 'russian-twist', 'mountain-climber'],
        cooldown: ['Étirement dos (posture enfant 1 min)'],
        caloriesEstimate: 320,
      },
      {
        day: 2,
        name: 'Mercredi — Bras',
        focus: 'Bras',
        duration: '40 min',
        warmup: ['3 min corde à sauter', '10 pompes contre un mur'],
        exercises: ['pushup', 'biceps-curl', 'triceps-dip', 'hammer-curl', 'overhead-extension'],
        cooldown: ['Étirement triceps 30 sec par bras', 'Étirement poitrine'],
        caloriesEstimate: 310,
      },
      {
        day: 3,
        name: 'Vendredi — Dos',
        focus: 'Dos',
        duration: '35 min',
        warmup: ['2 min corde', '15 rotations épaules'],
        exercises: ['bent-over-row', 'reverse-fly', 'superman', 'bird-dog', 'pull-apart'],
        cooldown: ['Étirement dos (chat / vache 10x)', 'Posture enfant 1 min'],
        caloriesEstimate: 280,
      },
      {
        day: 4,
        name: 'Dimanche — HIIT corde',
        focus: 'Cardio',
        duration: '25 min',
        warmup: ['3 min marche rapide'],
        exercises: ['jump-rope', 'burpee', 'high-knees', 'mountain-climber'],
        cooldown: ['Marche 5 min', 'Étirements complets'],
        caloriesEstimate: 380,
      },
    ],
  },

  // ===================== SEMAINE 3 =====================
  {
    week: 3,
    title: 'Semaine 3 — Intensité',
    goal: 'Réduis la pause. Exécute des super-sets (2 exos enchaînés sans pause).',
    days: [
      {
        day: 1,
        name: 'Lundi — Abdos brûle-graisse',
        focus: 'Ventre',
        duration: '35 min',
        warmup: ['3 min corde à sauter'],
        exercises: ['jump-rope', 'plank', 'crunch', 'leg-raise', 'russian-twist', 'mountain-climber'],
        cooldown: ['Étirement dos (cobra 30 sec)'],
        caloriesEstimate: 340,
      },
      {
        day: 2,
        name: 'Mercredi — Haut du corps',
        focus: 'Bras / Dos',
        duration: '45 min',
        warmup: ['3 min corde', '10 pompes faciles'],
        exercises: ['pushup', 'bent-over-row', 'biceps-curl', 'triceps-dip', 'reverse-fly', 'superman'],
        cooldown: ['Étirements bras + dos'],
        caloriesEstimate: 360,
      },
      {
        day: 3,
        name: 'Vendredi — Full Body',
        focus: 'Full body',
        duration: '40 min',
        warmup: ['3 min corde à sauter'],
        exercises: ['squat', 'pushup', 'bent-over-row', 'plank', 'lunges', 'jump-rope'],
        cooldown: ['Étirements complets 5 min'],
        caloriesEstimate: 400,
      },
      {
        day: 4,
        name: 'Dimanche — HIIT',
        focus: 'Cardio',
        duration: '30 min',
        warmup: ['2 min marche rapide', '1 min corde'],
        exercises: ['jump-rope', 'burpee', 'mountain-climber', 'jumping-jack', 'high-knees'],
        cooldown: ['Marche 5 min', 'Étirements'],
        caloriesEstimate: 420,
      },
    ],
  },

  // ===================== SEMAINE 4 =====================
  {
    week: 4,
    title: 'Semaine 4 — Le test',
    goal: 'Tu valides tes progrès. Compare au jour 1. Pèse-toi, prends des photos.',
    days: [
      {
        day: 1,
        name: 'Lundi — Ventre hardcore',
        focus: 'Ventre',
        duration: '40 min',
        warmup: ['3 min corde à sauter'],
        exercises: ['jump-rope', 'plank', 'leg-raise', 'crunch', 'russian-twist', 'mountain-climber', 'dead-bug'],
        cooldown: ['Étirements ventre + dos'],
        caloriesEstimate: 380,
      },
      {
        day: 2,
        name: 'Mercredi — Bras pump',
        focus: 'Bras',
        duration: '45 min',
        warmup: ['3 min corde'],
        exercises: ['pushup', 'biceps-curl', 'triceps-dip', 'hammer-curl', 'overhead-extension', 'pushup'],
        cooldown: ['Étirements bras complets'],
        caloriesEstimate: 350,
      },
      {
        day: 3,
        name: 'Vendredi — Dos & Posture',
        focus: 'Dos',
        duration: '40 min',
        warmup: ['2 min corde', 'Rotations épaules'],
        exercises: ['bent-over-row', 'reverse-fly', 'superman', 'bird-dog', 'pull-apart', 'pushup'],
        cooldown: ['Étirements dos + cobra'],
        caloriesEstimate: 320,
      },
      {
        day: 4,
        name: 'Dimanche — Test cardio',
        focus: 'Cardio',
        duration: '30 min',
        warmup: ['3 min marche rapide'],
        exercises: ['jump-rope', 'burpee', 'high-knees', 'jumping-jack', 'mountain-climber', 'jump-rope'],
        cooldown: ['Marche + étirements complets 10 min'],
        caloriesEstimate: 450,
      },
    ],
  },
];

export const NUTRITION_TIPS = [
  {
    title: 'Boire 2,5 à 3 L d\'eau par jour',
    body:
      "Ton corps en a besoin pour brûler les graisses et éviter la rétention (ce qui donne un effet ventre gonflé). Une gourde à côté de toi toute la journée, c'est l'astuce.",
    icon: '💧',
  },
  {
    title: 'Protéines à chaque repas',
    body:
      "Œufs, poulet, thon, fromage blanc 0%, lentilles... ~1,6 g/kg soit ~145 g/jour pour toi. Les protéines calent, maintiennent le muscle et consomment de l'énergie à digérer.",
    icon: '🥩',
  },
  {
    title: 'Supprimer les boissons sucrées',
    body:
      "Sodas, jus de fruits, sirops = du sucre pur qui se stocke directement sur le ventre. Eau, thé, café non sucré, eau pétillante aromatisée = oui.",
    icon: '🥤',
  },
  {
    title: 'Manger des légumes à chaque repas',
    body:
      "Moitié de l'assiette en légumes (crus ou cuits). Ça cale, c'est peu calorique, plein de fibres. Tu manges plus mais tu stockes moins.",
    icon: '🥦',
  },
  {
    title: 'Déficit calorique modéré',
    body:
      "Pour un mec de 1m95/90 kg actif : ~2200 kcal/jour. Vise 1800-2000 kcal pour perdre ~500 g/semaine. N'affame jamais : tu craqueras et tout reviendra.",
    icon: '⚡',
  },
  {
    title: 'Dormir 7 à 8 h',
    body:
      'Le sommeil fait maigrir. Sérieux. Manque de sommeil = hormones de la faim en vrille + moins de récupération musculaire. Dodo avant minuit > tout.',
    icon: '😴',
  },
  {
    title: 'Pas de régime miracle',
    body:
      "Jeûne 24h, keto extrême, détox... tout ça ne marche pas sur le long terme. Mange équilibré, bouge, dors. C'est tout.",
    icon: '🚫',
  },
  {
    title: 'Le cheat meal OK (1/semaine)',
    body:
      "Tu peux manger la pizza ou le burger une fois par semaine. Ça aide psychologiquement et ça ne casse rien. Ce qui compte = ce que tu fais 90% du temps.",
    icon: '🍕',
  },
];

export const MOTIVATION_QUOTES = [
  {
    text: "La seule mauvaise séance, c'est celle que tu n'as pas faite.",
    author: 'Vieux proverbe de coach',
  },
  {
    text: 'Tu ne dois pas être meilleur que les autres, juste meilleur qu\'hier.',
    author: 'Anonyme',
  },
  {
    text: "Le corps accomplit ce que l'esprit croit possible.",
    author: 'Napoleon Hill',
  },
  {
    text: "30 minutes, c'est 2% de ta journée. Tu peux te les offrir.",
    author: 'Rappel quotidien',
  },
  {
    text: "La discipline, c'est choisir ce que tu veux le plus, contre ce que tu veux maintenant.",
    author: 'Abraham Lincoln',
  },
  {
    text: "Tu n'as pas besoin de motivation tous les jours. Tu as besoin de discipline.",
    author: 'Anonyme',
  },
];
