import { motion } from "motion/react";
import { Heart } from "lucide-react";

interface FloatingHeartProps {
  delay?: number;
  size?: number;
  startX?: number;
}

export function FloatingHeart({ delay = 0, size = 20, startX }: FloatingHeartProps) {
  const x = startX ?? Math.random() * 100;
  
  return (
    <motion.div
      className="fixed pointer-events-none z-40"
      style={{ left: `${x}%` }}
      initial={{ y: "100vh", opacity: 0, scale: 0 }}
      animate={{
        y: "-10vh",
        opacity: [0, 1, 1, 0],
        scale: [0, 1, 1, 0],
        x: [0, -20, 20, -10, 10, 0],
      }}
      transition={{
        duration: 8,
        delay: delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 5,
        ease: "easeOut",
      }}
    >
      <Heart
        className="text-pink-400 fill-pink-400"
        style={{ width: size, height: size, filter: "drop-shadow(0 0 8px rgba(244, 114, 182, 0.5))" }}
      />
    </motion.div>
  );
}
