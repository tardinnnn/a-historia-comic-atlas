import { useEffect, useRef } from "react";

/** Generated ambient drone that shifts with each scenario. */
export function useAmbient(enabled: boolean, freq: number) {
  const ref = useRef<{ ctx: AudioContext; oscs: OscillatorNode[]; gain: GainNode } | null>(null);

  useEffect(() => {
    if (!enabled) {
      if (ref.current) { ref.current.gain.gain.linearRampToValueAtTime(0, ref.current.ctx.currentTime + 0.5); }
      return;
    }
    if (!ref.current) {
      const ctx = new AudioContext();
      const gain = ctx.createGain(); gain.gain.value = 0;
      const filter = ctx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 600;
      filter.connect(gain); gain.connect(ctx.destination);
      const oscs = [1, 1.5, 2.01].map((m, i) => {
        const o = ctx.createOscillator(); o.type = i === 0 ? "sawtooth" : "sine";
        o.frequency.value = freq * m; o.connect(filter); o.start(); return o;
      });
      ref.current = { ctx, oscs, gain };
    }
    const { ctx, oscs, gain } = ref.current;
    void ctx.resume();
    oscs.forEach((o, i) => o.frequency.linearRampToValueAtTime(freq * [1, 1.5, 2.01][i]!, ctx.currentTime + 1.5));
    gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 1);
  }, [enabled, freq]);

  useEffect(() => () => { void ref.current?.ctx.close(); }, []);
}
