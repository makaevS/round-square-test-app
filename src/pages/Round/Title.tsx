import { Box, Typography } from "@mui/material";
import { useAtomValue } from "jotai";
import { nameAtom } from "../../atoms";
import type { RoundStatus } from "../../types";

export interface TitleProps {
  status: RoundStatus | undefined;
}

export const Title = ({ status }: TitleProps) => {
  const name = useAtomValue(nameAtom);
  return (
    <Box className="flex items-center">
      <Typography className="m-auto" variant="h5">
        {status === "active" && "Раунды"}
        {status === "cooldown" && "cooldown"}
        {status === "finished" && "Раунд завершен"}
      </Typography>
      <Typography variant="body1">{name}</Typography>
    </Box>
  );
};
