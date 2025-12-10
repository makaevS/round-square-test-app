import { Box } from "@mui/material";
import goose from "./goose.jpg";
import { useRoundTapMutation } from "../../api/useRoundTapMutation";
import type { RoundStatus } from "../../types";

export interface GooseProps {
  id: string;
  status: RoundStatus | undefined;
}

export const Goose = ({ id, status }: GooseProps) => {
  const { mutate } = useRoundTapMutation(id);
  return (
    <Box
      className={`w-3/4 ml-auto mr-auto ${status === "active" ? "cursor-pointer" : ""}`}
      onClick={status === "active" ? () => mutate() : undefined}
    >
      <img src={goose} />
    </Box>
  );
};
