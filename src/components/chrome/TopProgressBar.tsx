import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const TopProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[4px] bg-[#E85D3F] origin-left z-50 pointer-events-none"
    />
  );
};
