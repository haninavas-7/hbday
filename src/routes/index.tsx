import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Balloons } from "@/components/Balloons";
import { CountdownScreen } from "@/components/CountdownScreen";
import { LoadingScreen } from "@/components/LoadingScreen";
import { BirthdayCard } from "@/components/BirthdayCard";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "🎂 Happy Birthday — A Surprise For You" },
      {
        name: "description",
        content:
          "A little birthday surprise: countdown, a cute loading moment, and a flip card with a heartfelt message just for you.",
      },
      { property: "og:title", content: "🎂 Happy Birthday — A Surprise For You" },
      {
        property: "og:description",
        content: "Open your animated birthday card with confetti and floating balloons.",
      },
    ],
  }),
});

type Stage = "countdown" | "loading" | "card";

function Index() {
  const [stage, setStage] = useState<Stage>("countdown");

  return (
    <main className="relative min-h-screen overflow-hidden bg-birthday">
      <Balloons count={16} />

      <AnimatePresence mode="wait">
        {stage === "countdown" && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CountdownScreen from={10} onComplete={() => setStage("loading")} />
          </motion.div>
        )}

        {stage === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <LoadingScreen duration={3500} onComplete={() => setStage("card")} />
          </motion.div>
        )}

        {stage === "card" && (
          <motion.div
            key="card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <BirthdayCard />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
