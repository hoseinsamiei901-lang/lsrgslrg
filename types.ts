
export enum UserStatus {
  IF_DONE = 'DONE', // Level 1: Efficient
  IF_CAN = 'CAN',   // Level 2: Near target
  IF_NOT = 'NOT'    // Level 3: Critical
}

export interface User {
  id: string;
  name: string;
  status: UserStatus;
  coins: number;
  currentConsumption: number;
  patternLimit: number;
  activeIfs: string[];
}

export interface Project {
  id: string;
  title: string;
  target: string;
  participants: number;
  targetParticipants: number;
  progress: number;
  reward: string;
  location: string;
}

export interface AgeIdea {
  id: string;
  title: string;
  cost: number;
  reward: number;
  category: 'water' | 'electricity' | 'gas';
}
