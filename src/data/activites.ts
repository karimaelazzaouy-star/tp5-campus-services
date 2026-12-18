export type Activite = {
  id: string;
  activité: string;
  capacité: number;
  inscrits: number;
  restantes: number;
};

export const activites: Activite[] = [
  { id: 'a1' , activité: 'Atelier Expo', capacité: 12, inscrits: 9, restantes: 3 },
  { id: 'a2' , activité: 'Initiation Git', capacité: 18, inscrits: 18, restantes: 0 },
  { id: 'a3', activité: 'Conférence IA', capacité: 60, inscrits: 45, restantes: 15 },
  { id: 'a4' , activité: 'Visite laboratoire', capacité: 15, inscrits: 12, restantes: 3 },
  { id: 'a5', activité: 'UX mobile', capacité: 20, inscrits: 11, restantes: 9 },
  { id: 'a6', activité: 'Forum stages', capacité: 80, inscrits: 70, restantes: 10 },
];