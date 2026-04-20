import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import birthdayPerson from "@/assets/birthday-person.jpg";

export function BirthdayCard() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    // Confetti burst
    const fire = (particleRatio: number, opts: confetti.Options) => {
      confetti({
        origin: { y: 0.7 },
        particleCount: Math.floor(200 * particleRatio),
        ...opts,
      });
    };
    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.9 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12 text-center"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-shadow-soft mb-10 text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-[var(--accent-rose)] via-[var(--accent-violet)] to-[var(--accent-rose)] bg-clip-text text-transparent"
      >
        🎂 Happy Birthday to You 🎂
      </motion.h1>

      {/* Flip card */}
      <div className="perspective-1000 w-full max-w-md">
        <button
          type="button"
          onClick={handleOpen}
          aria-label={opened ? "Card opened" : "Open your card"}
          className="relative h-80 md:h-96 w-full preserve-3d transition-transform duration-700 ease-out cursor-pointer"
          style={{ transform: opened ? "rotateY(180deg)" : "rotateY(0deg)" }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 backface-hidden rounded-3xl p-8 flex flex-col items-center justify-center shadow-[var(--shadow-soft)]"
            style={{ background: "var(--gradient-card)" }}
          >
            <div className="relative mb-5 animate-pulse-soft">
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-60"
                style={{ background: "var(--gradient-card-back)" }}
              />
              <img
                src={birthdayPerson}
                alt="Birthday celebrant with party hat"
                width={768}
                height={768}
                loading="lazy"
                className="relative h-32 w-32 md:h-36 md:w-36 rounded-full object-cover ring-4 ring-white/70 shadow-lg"
              />
            </div>
            <p className="text-xl md:text-2xl font-semibold text-foreground/80">
              🎁 Click to open your card
            </p>
            <p className="mt-2 text-sm text-foreground/50">tap me ✨</p>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl p-8 flex flex-col items-center justify-center shadow-[var(--shadow-soft)] text-white"
            style={{ background: "var(--gradient-card-back)" }}
          >
            {/* sparkles */}
            {opened &&
              Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute text-2xl animate-sparkle"
                  style={{
                    top: `${10 + (i * 13) % 70}%`,
                    left: `${5 + (i * 17) % 85}%`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                >
                  ✨
                </span>
              ))}
            <div className="text-5xl mb-4">💖</div>
            <p className="text-lg md:text-xl font-medium leading-relaxed">
              Wishing you endless happiness, love, and success.
              <br />
              You are truly special 💖
            </p>
          </div>
        </button>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-10 text-base md:text-lg text-foreground/70"
      >
        Hope your day is filled with joy and beautiful memories 🌸
      </motion.p>
    </motion.div>
  );
}
