import { useQuery } from "@tanstack/react-query";
import { isRound, isStats, type Round, type Stats } from "../types";

const ROUND_UNKNOWN_ERROR_CAUSE = "ROUND_UNKNOWN_ERROR_CAUSE";

export interface RoundQueryResp {
  round: Round;
  myStats: Stats;
  topStats: (Stats & {
    user: {
      username: "string";
    };
  })[];
}

export const useRoundQuery = (id: string, enabled: boolean) =>
  useQuery({
    queryKey: [`/api/v1/rounds/${id}`] as const,
    queryFn: async ({ signal, queryKey: [url] }): Promise<RoundQueryResp> => {
      const response = await fetch(url, {
        method: "GET",
        signal,
      });
      const json = await response.json();
      if (!response.ok || !isResp(json)) {
        if (typeof json === "object" && json !== null && "message" in json) {
          console.error(json.message);
        }
        throw new Error("Не удалось загрузить раунд, попробуйте позже", {
          cause: ROUND_UNKNOWN_ERROR_CAUSE,
        });
      }
      return json;
    },
    refetchInterval: 1000,
    enabled: !!id && enabled,
  });

const isResp = (value: unknown): value is RoundQueryResp =>
  typeof value === "object" &&
  value !== null &&
  "round" in value &&
  isRound(value.round) &&
  "myStats" in value &&
  isStats(value.myStats) &&
  "topStats" in value &&
  Array.isArray(value.topStats) &&
  value.topStats.every(
    (item) =>
      isStats(item) &&
      "user" in item &&
      typeof item.user === "object" &&
      item.user !== null &&
      "username" in item.user &&
      typeof item.user.username === "string",
  );
