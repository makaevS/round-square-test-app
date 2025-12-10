import { Card, Box, Typography, Stack } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { formatTime, getRoundStatus } from "../../utils";
import { Link } from "react-router";

export interface ItemProps {
  id: string;
  startTime: string;
  endTime: string;
}

export const Item = ({ id, startTime, endTime }: ItemProps) => {
  const start = useMemo(() => formatTime(startTime), [startTime]);
  const end = useMemo(() => formatTime(endTime), [endTime]);
  const [_status, setStatus] = useState(() =>
    getRoundStatus(startTime, endTime),
  );
  useEffect(() => {
    const intervalId = setInterval(
      () => setStatus(getRoundStatus(startTime, endTime)),
      1000,
    );
    return () => clearInterval(intervalId);
  }, [setStatus, startTime, endTime]);
  let status = "Активен";
  if (_status !== "active") {
    status = _status;
  }
  return (
    <Card
      className="w-full rounded-3xl border-blue-300 border-2 p-6 flex flex-col gap-6"
      elevation={0}
    >
      <Box className="flex gap-1">
        <Typography variant="body1">Round ID:</Typography>
        <Link to={`../${id}`}>
          <Typography className="text-blue-800" variant="body1">
            {id}
          </Typography>
        </Link>
      </Box>
      <Stack>
        <Box className="flex gap-1">
          <Typography variant="body1">Start:</Typography>
          <Typography variant="body1">{start}</Typography>
        </Box>
        <Box className="flex gap-1">
          <Typography variant="body1">End:</Typography>
          <Typography variant="body1">{end}</Typography>
        </Box>
      </Stack>
      <hr className="border-blue-300 border-t-2" />
      <Box className="flex gap-1">
        <Typography variant="body1">Статус:</Typography>
        <Typography variant="body1">{status}</Typography>
      </Box>
    </Card>
  );
};
