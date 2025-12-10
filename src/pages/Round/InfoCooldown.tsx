import { Box, Stack, Typography } from "@mui/material";
import { useAtoms } from "./atoms";
import { useLayoutEffect } from "react";
import { parseISO, differenceInSeconds, intervalToDuration } from "date-fns";
import { useAtom } from "jotai";

export interface InfoCooldownProps {
  startTime: string;
}

export const InfoCooldown = ({ startTime }: InfoCooldownProps) => {
  const { estimatedAtom } = useAtoms();
  const [estimated, setEstimated] = useAtom(estimatedAtom);
  useLayoutEffect(() => {
    if (!startTime) return;
    const start = parseISO(startTime);
    const intervalId = setInterval(() => {
      const now = new Date();
      const diff = differenceInSeconds(start, now);
      const duration = intervalToDuration({ start: 0, end: diff * 1000 });
      const zeroPad = (value: number) => String(value).padStart(2, "0");
      const est = `${zeroPad(duration.minutes ?? 0)}:${zeroPad(duration.seconds ?? 0)}`;
      setEstimated(est);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [startTime, setEstimated]);
  return (
    <Stack className="items-center m-auto">
      <Typography variant="body1">cooldown</Typography>
      <Box className="flex gap-1">
        <Typography variant="body1">До начала раунда:</Typography>
        <Typography variant="body1">{estimated}</Typography>
      </Box>
    </Stack>
  );
};
