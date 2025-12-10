import type { RoundStatus } from "./types";
import { format, isBefore, parseISO } from "date-fns";

export const getRoundStatus = (
  startTime: string,
  endTime: string,
): RoundStatus => {
  const now = new Date();
  const start = parseISO(startTime);
  const stop = parseISO(endTime);
  if (isBefore(now, start)) {
    return "cooldown";
  }
  if (isBefore(now, stop)) {
    return "active";
  }
  return "finished";
};

export const formatTime = (time: string): string => {
  const date = parseISO(time);
  return format(date, "dd.MM.yyyy, HH:mm:ss");
};
