import { useEffect, type PropsWithChildren } from "react";
import {
  LOGIN_PASSWORD_INVALID_CAUSE,
  LOGIN_UNKNOWN_ERROR_CAUSE,
  useLoginMutation,
} from "../../api/useLoginMutation";
import { useAtoms } from "./atoms";
import { useAtomValue, useSetAtom } from "jotai";
import { useNavigate } from "react-router";
import { Typography } from "@mui/material";

export const Form = ({ children }: PropsWithChildren) => {
  const {
    usernameAtom,
    usernameErrorAtom,
    usernameLongAtom,
    usernameShortAtom,
    passwordAtom,
    passwordErrorAtom,
    passwordLongAtom,
    passwordShortAtom,
  } = useAtoms();
  const username = useAtomValue(usernameAtom);
  const setUsernameError = useSetAtom(usernameErrorAtom);
  const usernameLong = useAtomValue(usernameLongAtom);
  const usernameShort = useAtomValue(usernameShortAtom);
  const password = useAtomValue(passwordAtom);
  const setPasswordError = useSetAtom(passwordErrorAtom);
  const passwordLong = useAtomValue(passwordLongAtom);
  const passwordShort = useAtomValue(passwordShortAtom);
  const { isSuccess, error, mutate } = useLoginMutation();
  const errorMessage =
    error?.cause === LOGIN_PASSWORD_INVALID_CAUSE ||
    error?.cause === LOGIN_UNKNOWN_ERROR_CAUSE
      ? error.message
      : "";
  const navigate = useNavigate();
  useEffect(() => {
    if (!isSuccess) return;
    navigate("rounds");
  }, [isSuccess, navigate]);
  return (
    <form
      className="flex flex-col items-center gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        let error = false;
        if (usernameLong || usernameShort) {
          setUsernameError(true);
          error = true;
        }
        if (passwordLong || passwordShort) {
          setPasswordError(true);
          error = true;
        }
        if (error) return;
        mutate({ username, password });
      }}
    >
      {children}
      {!!errorMessage && (
        <Typography className="text-red-500" variant="subtitle2">
          {errorMessage}
        </Typography>
      )}
    </form>
  );
};
