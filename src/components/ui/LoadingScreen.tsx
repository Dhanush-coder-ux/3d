import { Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { birthdayContent } from "../../data/birthdayContent";

interface LoadingScreenProps {
  visible: boolean;
}

export function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#120a21] px-6 text-center"
        >
          <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
            <div className="absolute inset-0 animate-spin rounded-full border border-champagne/30 border-t-champagne" />
            <div className="absolute inset-2 animate-pulse rounded-full border border-blush/30" />
            <Sparkles className="h-7 w-7 text-champagne" />
          </div>
          <p className="font-display text-xl tracking-wide text-pearl sm:text-2xl">
            {birthdayContent.intro.loadingText}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
