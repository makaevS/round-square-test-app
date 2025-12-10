import { useQuery } from "@tanstack/react-query";
import { isRound, type Round } from "../types";

export const ROUNDS_UNKNOWN_ERROR_CAUSE = "ROUNDS_UNKNOWN_ERROR_CAUSE";

export interface UseRoundsQueryResp {
  data: Round[];
  pagination: {
    limit: number | null;
    nextCursor: null | null;
    hasMore: boolean | null;
  };
}

export const useRoundsQuery = () => {
  return useQuery({
    queryKey: ["/api/v1/rounds"] as const,
    queryFn: async ({
      signal,
      queryKey: [url],
    }): Promise<UseRoundsQueryResp> => {
      const urlComplete1 = `${url}?cursor=&limit=5&status=active`;
      const promise1 = fetch(urlComplete1, {
        method: "GET",
        signal,
      });
      const urlComplete2 = `${url}?cursor=&limit=5&status=cooldown`;
      const promise2 = fetch(urlComplete2, {
        method: "GET",
        signal,
      });
      const [response1, response2] = await Promise.all([promise1, promise2]);
      const json1 = await response1.json();
      if (!response1.ok || !isResp(json1)) {
        if (typeof json1 === "object" && json1 !== null && "message" in json1) {
          console.error(json1.message);
        }
        throw new Error("Не удалось загрузить раунды, попробуйте позже", {
          cause: ROUNDS_UNKNOWN_ERROR_CAUSE,
        });
      }
      const json2 = await response2.json();
      if (!response2.ok || !isResp(json2)) {
        if (typeof json2 === "object" && json2 !== null && "message" in json2) {
          console.error(json2.message);
        }
        throw new Error("Не удалось загрузить раунды, попробуйте позже", {
          cause: ROUNDS_UNKNOWN_ERROR_CAUSE,
        });
      }
      return {
        data: [...json1.data, ...json2.data],
        pagination: json1.pagination,
      };
    },
    refetchInterval: 1000,
    retry: false,
  });
};

const isResp = (value: unknown): value is UseRoundsQueryResp =>
  typeof value === "object" &&
  value !== null &&
  "data" in value &&
  Array.isArray(value.data) &&
  value.data.every(isRound) &&
  "pagination" in value &&
  typeof value.pagination === "object" &&
  value.pagination !== null &&
  "limit" in value.pagination &&
  (value.pagination.limit === null ||
    typeof value.pagination.limit === "number") &&
  "nextCursor" in value.pagination &&
  (value.pagination.nextCursor === null ||
    typeof value.pagination.nextCursor === "string") &&
  "hasMore" in value.pagination &&
  (value.pagination.hasMore === null ||
    typeof value.pagination.hasMore === "boolean");
