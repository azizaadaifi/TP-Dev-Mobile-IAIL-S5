export type Activite = {
  id: string;
  nom: string;
  capacite: number;
  inscrits: number;
  restantes: number;
};
export const activites: Activite[] = [
  {id: "a1",nom: "Atelier Expo",capacite: 12,inscrits: 9,restantes: 3},
  {id: "a2",nom: "Initiation Git",capacite: 18,inscrits: 18,restantes: 0  },
  {id: "a3",nom: "Conférence IA",capacite: 60,inscrits: 45,restantes: 15},
  {id: "a4",nom: "Visite laboratoire",capacite: 15,inscrits: 12,restantes: 3},
  {id: "a5",nom: "UX mobile",capacite: 20,inscrits: 11,restantes: 9},
  {id: "a6",nom: "Forum stages",capacite: 80,inscrits: 70,restantes: 10},
];