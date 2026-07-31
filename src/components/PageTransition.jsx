import { motion } from 'framer-motion';

export default function PageTransition({ children }) {
  return (
    <motion.div
      // 1. Initial state (Before the page loads)
      initial={{ opacity: 0, y: 15 }}
      // 2. Animate to this state (When the page is visible)
      animate={{ opacity: 1, y: 0 }}
      // 3. Exit state (When leaving the page)
      exit={{ opacity: 0, y: -15 }}
      // 4. Timing and easing
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full flex flex-col items-center grow"
    >
      {children}
    </motion.div>
  );
}