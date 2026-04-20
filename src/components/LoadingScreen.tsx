import { useEffect } from "react";
import { motion } from "framer-motion";

interface Props {
  duration?: number;
  onComplete: () => void;
}

export function LoadingScreen({ duration = 3500, onComplete }: Props) {
  useEffect(() => {
    const t = setTimeout(onComplete, duration);
    return () => clearTimeout(t);
  }, [duration, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <div className="relative mb-10 flex h-32 w-32 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-[var(--pastel-pink)] border-t-[var(--accent-violet)] animate-spin" />
        <div className="text-5xl animate-pulse-soft">🎁</div>
      </div>

      <motion.p
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-xl md:text-2xl font-medium text-foreground/80"
      >
        🎁 A little surprise for you is preparing…
      </motion.p>

      <p className="mt-3 text-sm text-foreground/50">just a moment</p>
    </motion.div>
  );
}
