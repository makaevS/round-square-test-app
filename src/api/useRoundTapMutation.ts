import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isStats, type Stats } from "../types";
import type { RoundQueryResp } from "./useRoundQuery";

const ROUND_TAP_UNKNOWN_ERROR_CAUSE = "ROUND_TAP_UNKNOWN_ERROR_CAUSE";

type Resp = Stats;

export const useRoundTapMutation = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (): Promise<Resp> => {
      const response = await fetch(`/api/v1/rounds/${id}/tap`, {
        method: "POST",
      });
      const json = await response.json();
      if (!response.ok || !isResp(json)) {
        if (typeof json === "object" && json !== null && "message" in json) {
          console.error(json.message);
        }
        throw new Error("Не удалось тапнуть, попробуйте позже", {
          cause: ROUND_TAP_UNKNOWN_ERROR_CAUSE,
        });
      }
      return json;
    },
    onSuccess: (resp) => {
      queryClient.invalidateQueries({ queryKey: [`/api/v1/rounds/${id}`] });
      queryClient.setQueryData<RoundQueryResp>(
        [`/api/v1/rounds/${id}`],
        (prev) =>
          prev
            ? {
                ...prev,
                myStats: resp,
              }
            : prev,
      );
    },
  });
};

const isResp = isStats;
