import { Box, Stack, Typography } from "@mui/material";
import { useAtoms } from "./atoms";
import { useLayoutEffect } from "react";
import { parseISO, differenceInSeconds, intervalToDuration } from "date-fns";
import { useAtom } from "jotai";

export interface InfoActiveProps {
  endTime: string;
  score: number;
}

export const InfoActive = ({ endTime, score }: InfoActiveProps) => {
  const { estimatedAtom } = useAtoms();
  const [estimated, setEstimated] = useAtom(estimatedAtom);
  useLayoutEffect(() => {
    if (!endTime) return;
    const end = parseISO(endTime);
    const intervalId = setInterval(() => {
      const now = new Date();
      const diff = differenceInSeconds(end, now);
      const duration = intervalToDuration({ start: 0, end: diff * 1000 });
      const zeroPad = (value: number) => String(value).padStart(2, "0");
      const est = `${zeroPad(duration.minutes ?? 0)}:${zeroPad(duration.seconds ?? 0)}`;
      setEstimated(est);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [endTime, setEstimated]);
  return (
    <Stack className="items-center m-auto">
      <Typography variant="body1">Раунд активен!</Typography>
      <Box className="flex gap-1">
        <Typography variant="body1">До конца осталось:</Typography>
        <Typography variant="body1">{estimated}</Typography>
      </Box>
      <Box className="flex gap-1">
        <Typography variant="body1">Мои очки -</Typography>
        <Typography variant="body1">{score}</Typography>
      </Box>
    </Stack>
  );
};
