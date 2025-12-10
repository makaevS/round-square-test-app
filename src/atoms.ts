import { atom } from "jotai";
import type { Role } from "./types";

export const nameAtom = atom("");
export const roleAtom = atom<Role>("SURVIVOR");
