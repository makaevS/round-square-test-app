import { Button } from "@mui/material";
import { useLoginIsMutating } from "../../api/useLoginMutation";
import { useAtoms } from "./atoms";
import { useAtomValue } from "jotai";

export const Submit = () => {
  const isPending = useLoginIsMutating();
  const { loginFormInvalidAtom } = useAtoms();
  const loginFormInvalid = useAtomValue(loginFormInvalidAtom);
  return (
    <Button
      className="text-blue-800 border-blue-800"
      type="submit"
      variant="outlined"
      loading={isPending}
      disabled={loginFormInvalid}
    >
      Войти
    </Button>
  );
};
