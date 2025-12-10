import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ROUNDS_UNKNOWN_ERROR_CAUSE,
  type UseRoundsQueryResp,
} from "./useRoundsQuery";
import { isRound, type Round } from "../types";

type Resp = Round;

export const useRoundsMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (): Promise<Resp> => {
      const response = await fetch("/api/v1/rounds", {
        method: "POST",
      });
      const json = await response.json();
      if (!response.ok || !isResp(json)) {
        if (typeof json === "object" && json !== null && "message" in json) {
          console.error(json.message);
        }
        throw new Error("Не удалось добавить раунд, попробуйте позже", {
          cause: ROUNDS_UNKNOWN_ERROR_CAUSE,
        });
      }
      return json;
    },
    onSuccess: (resp) => {
      queryClient.invalidateQueries({ queryKey: ["/api/v1/rounds"] });
      queryClient.setQueryData<UseRoundsQueryResp>(
        ["/api/v1/rounds"],
        (prev): UseRoundsQueryResp =>
          prev
            ? {
                ...prev,
                data: [resp, ...prev.data],
              }
            : {
                data: [resp],
                pagination: { hasMore: null, limit: null, nextCursor: null },
              },
      );
    },
  });
};

const isResp = isRound;
