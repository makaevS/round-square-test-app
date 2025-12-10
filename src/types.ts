export type Role = "SURVIVOR" | "ADMIN";

export const isRole = (value: unknown): value is Role =>
  value === "SURVIVOR" || value === "ADMIN";

export type RoundStatus = "active" | "cooldown" | "finished";

export type Round = {
  id: string;
  startTime: string;
  endTime: string;
  totalScore: number;
  createdAt: string;
};

export const isRound = (value: unknown): value is Round =>
  typeof value === "object" &&
  value !== null &&
  "id" in value &&
  typeof value.id === "string" &&
  "startTime" in value &&
  typeof value.startTime === "string" &&
  "endTime" in value &&
  typeof value.endTime === "string" &&
  "totalScore" in value &&
  typeof value.totalScore === "number" &&
  "createdAt" in value &&
  typeof value.createdAt === "string";

export interface Stats {
  taps: number;
  score: number;
}

export const isStats = (value: unknown): value is Stats =>
  typeof value === "object" &&
  value !== null &&
  "taps" in value &&
  typeof value.taps === "number" &&
  "score" in value &&
  typeof value.score === "number";
