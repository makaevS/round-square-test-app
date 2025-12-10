import { Box, Button, Typography } from "@mui/material";
import { useRoundsMutation } from "../../api/useRoundsMutation";

export const AddBtn = () => {
  const { isPending, isError, mutate } = useRoundsMutation();
  return (
    <Box className="flex">
      <Button
        className="text-blue-800 border-blue-800"
        variant="outlined"
        loading={isPending}
        onClick={() => mutate()}
      >
        Создать раунд
      </Button>
      {isError && (
        <Typography variant="body1">Не удалось создать раунд</Typography>
      )}
    </Box>
  );
};
