import { motion } from "framer-motion";

export function FadeInUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FloatingCard({ children, delay = 0, yOffset = 8, className = "" }) {
  return (
    <motion.div
      animate={{ y: [-yOffset / 2, yOffset / 2, -yOffset / 2] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
