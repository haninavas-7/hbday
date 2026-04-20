import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface Props {
  from?: number;
  onComplete: () => void;
}

export function CountdownScreen({ from = 10, onComplete }: Props) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (count <= 0) {
      const t = setTimeout(onComplete, 600);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCount((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [count, onComplete]);

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-2xl md:text-3xl font-medium text-foreground/80"
      >
        🎉 Surprise starting in
      </motion.p>

      <div className="relative h-40 md:h-56 w-40 md:w-56 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={count}
            initial={{ opacity: 0, scale: 0.4, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.6, y: -30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute text-shadow-soft text-[8rem] md:text-[11rem] font-extrabold bg-gradient-to-br from-[var(--accent-rose)] to-[var(--accent-violet)] bg-clip-text text-transparent"
          >
            {count > 0 ? count : "✨"}
          </motion.span>
        </AnimatePresence>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 text-base md:text-lg text-foreground/60"
      >
        Get ready for something special…
      </motion.p>
    </div>
  );
}
