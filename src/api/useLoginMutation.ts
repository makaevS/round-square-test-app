import { useIsMutating, useMutation } from "@tanstack/react-query";
import { isRole, type Role } from "../types";
import { useSetAtom } from "jotai";
import { nameAtom, roleAtom } from "../atoms";

export const LOGIN_PASSWORD_INVALID_CAUSE = "LOGIN_PASSWORD_INVALID_CAUSE";
export const LOGIN_UNKNOWN_ERROR_CAUSE = "LOGIN_UNKNOWN_ERROR_CAUSE";

interface Req {
  username: string;
  password: string;
}

interface Resp {
  username: string;
  role: Role;
  token: string;
}

const mutationKey = ["login"] as const;

export const useLoginMutation = () => {
  const setName = useSetAtom(nameAtom);
  const setRole = useSetAtom(roleAtom);
  return useMutation({
    mutationKey,
    mutationFn: async (req: Req): Promise<Resp> => {
      const response = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(req),
      });
      if (response.status === 401) {
        throw new Error("Неверный пароль", {
          cause: LOGIN_PASSWORD_INVALID_CAUSE,
        });
      }
      const json = await response.json();
      if (!response.ok || !isResp(json)) {
        if (typeof json === "object" && json !== null && "message" in json) {
          console.error(json.message);
        }
        throw new Error("Не удалось войти, попробуйте позже", {
          cause: LOGIN_UNKNOWN_ERROR_CAUSE,
        });
      }
      return json;
    },
    onSuccess: ({ username, role }) => {
      setName(username);
      setRole(role);
    },
  });
};

export const useLoginIsMutating = () => !!useIsMutating({ mutationKey });

const isResp = (value: unknown): value is Resp =>
  typeof value === "object" &&
  value !== null &&
  "username" in value &&
  typeof value.username === "string" &&
  "role" in value &&
  isRole(value.role) &&
  "token" in value &&
  typeof value.token === "string";
