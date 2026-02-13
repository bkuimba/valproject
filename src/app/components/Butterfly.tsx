import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface ButterflyProps {
  delay?: number;
}

export function Butterfly({ delay = 0 }: ButterflyProps) {
  const [path, setPath] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setPath({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
    });
  }, []);

  return (
    <motion.div
      className="fixed pointer-events-none z-50"
      initial={{ x: Math.random() * window.innerWidth, y: -50, opacity: 0 }}
      animate={{
        x: [
          path.x,
          path.x + 100,
          path.x - 100,
          path.x + 50,
          path.x - 50,
          path.x,
        ],
        y: [
          0,
          window.innerHeight * 0.2,
          window.innerHeight * 0.4,
          window.innerHeight * 0.6,
          window.innerHeight * 0.8,
          window.innerHeight + 50,
        ],
        opacity: [0, 1, 1, 1, 1, 0],
        rotate: [0, 10, -10, 5, -5, 0],
      }}
      transition={{
        duration: 15,
        delay: delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 10,
        ease: "easeInOut",
      }}
    >
      <div className="butterfly">
        <div className="butterfly-wing butterfly-wing-left"></div>
        <div className="butterfly-wing butterfly-wing-right"></div>
        <div className="butterfly-body"></div>
      </div>
    </motion.div>
  );
}
