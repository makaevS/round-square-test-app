import { FormControlLabel, TextField } from "@mui/material";
import { useLoginIsMutating } from "../../api/useLoginMutation";
import { useAtom, useAtomValue } from "jotai";
import { useAtoms } from "./atoms";

export const Password = () => {
  const isDisabled = useLoginIsMutating();
  const {
    passwordAtom,
    passwordLongAtom,
    passwordShortAtom,
    passwordErrorAtom,
  } = useAtoms();
  const [password, setPassword] = useAtom(passwordAtom);
  const passwordLong = useAtomValue(passwordLongAtom);
  const passwordShort = useAtomValue(passwordShortAtom);
  const passwordError = useAtomValue(passwordErrorAtom);
  const errorText = passwordLong
    ? "Не более 64 символов"
    : passwordShort
      ? "Не менее 3 символов"
      : "";
  return (
    <FormControlLabel
      className="items-start"
      labelPlacement="top"
      label="Пароль:"
      control={
        <TextField
          type="text"
          error={passwordError}
          disabled={isDisabled}
          value={password}
          helperText={passwordError ? errorText : ""}
          onChange={(event) => setPassword(event.target.value)}
        />
      }
    />
  );
};
