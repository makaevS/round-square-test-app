import { createScope, molecule, use } from "bunshi";
import { useMolecule } from "bunshi/react";
import { atom } from "jotai";

export const Scope = createScope(undefined);

const Molecule = molecule(() => {
  use(Scope);
  const estimatedAtom = atom("");
  return {
    estimatedAtom,
  };
});

export const useAtoms = () => useMolecule(Molecule);
