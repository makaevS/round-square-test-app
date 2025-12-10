import { FormControlLabel, TextField } from "@mui/material";
import { useLoginIsMutating } from "../../api/useLoginMutation";
import { useAtom, useAtomValue } from "jotai";
import { useAtoms } from "./atoms";

export const Username = () => {
  const isDisabled = useLoginIsMutating();
  const {
    usernameAtom,
    usernameLongAtom,
    usernameShortAtom,
    usernameErrorAtom,
  } = useAtoms();
  const [username, setUsername] = useAtom(usernameAtom);
  const usernameLong = useAtomValue(usernameLongAtom);
  const usernameShort = useAtomValue(usernameShortAtom);
  const usernameError = useAtomValue(usernameErrorAtom);
  const errorText = usernameLong
    ? "Не более 64 символов"
    : usernameShort
      ? "Не менее 3 символов"
      : "";
  return (
    <FormControlLabel
      className="items-start"
      labelPlacement="top"
      label="Имя пользователя:"
      control={
        <TextField
          type="text"
          error={usernameError}
          disabled={isDisabled}
          value={username}
          helperText={usernameError ? errorText : ""}
          onChange={(event) => setUsername(event.target.value)}
        />
      }
    />
  );
};
