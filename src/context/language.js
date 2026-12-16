import { createContext, useContext } from "react";
export const Lang = createContext(false);
export const useT = () => {
  const ne = useContext(Lang);
  return (en, np) => ne ? np || en : en;
};
export const useName = () => {
  const t = useT();
  return x => t(x.en, x.ne);
};
