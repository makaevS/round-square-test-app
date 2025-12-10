import { useAtomValue } from "jotai";
import { useRoundsQuery } from "../../api/useRoundsQuery";
import { Item } from "./Item";
import { nameAtom, roleAtom } from "../../atoms";
import { Box, Card, CircularProgress, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import { AddBtn } from "./AddBtn";

export default function Rounds() {
  const navigate = useNavigate();
  const name = useAtomValue(nameAtom);
  const role = useAtomValue(roleAtom);
  useEffect(() => {
    if (!name) navigate("..");
  }, [name, navigate]);
  const { isPending, data } = useRoundsQuery();
  return (
    <Card
      className="w-xl rounded-3xl border-blue-300 border-2 p-6 flex flex-col gap-6"
      elevation={0}
    >
      <Box className="flex items-center">
        <Typography className="m-auto" variant="h5">
          Список РАУНДОВ
        </Typography>
        <Typography variant="body1">{name}</Typography>
      </Box>
      <hr className="border-blue-300 border-t-2 -ml-6 -mr-6" />
      {role === "ADMIN" && <AddBtn />}
      {isPending && <CircularProgress />}
      {data?.data.map(({ id, startTime, endTime }) => (
        <Item key={id} id={id} startTime={startTime} endTime={endTime} />
      ))}
    </Card>
  );
}
