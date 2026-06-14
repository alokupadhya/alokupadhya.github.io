import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  if (hidden) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-[100] hidden md:block"
      style={{ left: pos.x, top: pos.y }}
      animate={{ x: -200, y: -200 }}
      transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.5 }}
    >
      <div
        className="h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.72 0.22 250 / 0.15) 0%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
