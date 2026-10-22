import { createContext, useContext, useState, type ReactNode } from "react";
import { useAmbient } from "@/hooks/use-ambient";

type Ctx = { sound: boolean; toggle: () => void; setFreq: (f: number) => void };
const SoundCtx = createContext<Ctx>({ sound: false, toggle: () => {}, setFreq: () => {} });

export function SoundProvider({ children }: { children: ReactNode }) {
  const [sound, setSound] = useState(false);
  const [freq, setFreq] = useState(55);
  useAmbient(sound, freq);
  return <SoundCtx.Provider value={{ sound, toggle: () => setSound((s) => !s), setFreq }}>{children}</SoundCtx.Provider>;
}

export const useSound = () => useContext(SoundCtx);
