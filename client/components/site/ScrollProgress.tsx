import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-0.5">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-primary to-cyan-500"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
