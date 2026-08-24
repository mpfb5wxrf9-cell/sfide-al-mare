export type ID = string;

export interface Person {
  id: ID;
  name: string;
  color: string;
  createdAt: number;
}

export type ChallengeCategory =
  | "generale"
  | "acqua"
  | "spiaggia"
  | "sociale"
  | "fisica"
  | "assurda";

export interface Challenge {
  id: ID;
  text: string;
  category: ChallengeCategory;
  active: boolean;
  createdAt: number;
}

export interface ChallengeSnapshot {
  id: ID;
  text: string;
  category: ChallengeCategory;
}

export interface AssignedChallenge {
  challenge: ChallengeSnapshot;
  done: boolean;
  doneAt: number | null;
}

export interface Assignment {
  personId: ID;
  personName: string;
  personColor: string;
  items: AssignedChallenge[];
}

export interface DailyDraw {
  date: string; // YYYY-MM-DD
  assignments: Assignment[];
  drawnAt: number;
}

export interface Settings {
  challengesPerPerson: number;
  avoidSameDayRepeats: boolean;
}
