import { createScope, molecule, use } from "bunshi";
import { useMolecule } from "bunshi/react";
import { atom } from "jotai";

export const Scope = createScope(undefined);

const Molecule = molecule(() => {
  use(Scope);
  const _usernameAtom = atom("");
  const usernameShortAtom = atom((get) => get(_usernameAtom).length < 3);
  const usernameLongAtom = atom((get) => get(_usernameAtom).length > 64);
  const usernameErrorAtom = atom(false);
  const usernameAtom = atom(
    (get) => get(_usernameAtom),
    (get, set, value: string) => {
      set(_usernameAtom, value);
      if (
        get(usernameErrorAtom) &&
        ((get(usernameLongAtom) && value.length <= 64) ||
          (get(usernameShortAtom) && value.length >= 3) ||
          (!get(usernameLongAtom) && !get(usernameShortAtom)))
      ) {
        set(usernameErrorAtom, false);
      }
    },
  );
  const _passwordAtom = atom("");
  const passwordShortAtom = atom((get) => get(_passwordAtom).length < 3);
  const passwordLongAtom = atom((get) => get(_passwordAtom).length > 64);
  const passwordErrorAtom = atom(false);
  const passwordAtom = atom(
    (get) => get(_passwordAtom),
    (get, set, value: string) => {
      set(_passwordAtom, value);
      if (
        get(passwordErrorAtom) &&
        ((get(passwordLongAtom) && value.length <= 64) ||
          (get(passwordShortAtom) && value.length >= 3) ||
          (!get(passwordLongAtom) && !get(passwordShortAtom)))
      ) {
        set(passwordErrorAtom, false);
      }
    },
  );
  const loginFormInvalidAtom = atom(
    (get) => get(usernameErrorAtom) || get(passwordErrorAtom),
  );
  return {
    usernameAtom,
    usernameShortAtom,
    usernameLongAtom,
    usernameErrorAtom,
    passwordAtom,
    passwordShortAtom,
    passwordLongAtom,
    passwordErrorAtom,
    loginFormInvalidAtom,
  };
});

export const useAtoms = () => useMolecule(Molecule);
