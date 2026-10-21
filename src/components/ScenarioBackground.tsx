import { AnimatePresence, motion } from "framer-motion";
import type { Era } from "@/data/chronos";

export function ScenarioBackground({ era }: { era: Era }) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-scrim">
      <AnimatePresence mode="sync">
        <motion.img
          key={era.id}
          src={era.bg}
          alt=""
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.4 }, scale: { duration: 18, ease: "linear" } }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-scrim/70 via-transparent to-scrim/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--scrim)_100%)]" />
    </div>
  );
}
