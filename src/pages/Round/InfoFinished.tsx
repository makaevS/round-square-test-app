import { Box, Typography } from "@mui/material";

export interface InfoFinishedProps {
  totalScore: number;
  topUsername: string;
  topScore: number;
  score: number;
}

export const InfoFinished = ({
  totalScore,
  topUsername,
  topScore,
  score,
}: InfoFinishedProps) => {
  return (
    <Box className="grid grid-cols-2 m-auto">
      <Typography variant="body1">Всего</Typography>
      <Typography className="text-end" variant="body1">
        {totalScore}
      </Typography>
      <Typography variant="body1">{`Победитель - ${topUsername ?? "Нет"}`}</Typography>
      <Typography className="text-end" variant="body1">
        {topScore}
      </Typography>
      <Typography variant="body1">Мои очки</Typography>
      <Typography className="text-end" variant="body1">
        {score}
      </Typography>
    </Box>
  );
};
