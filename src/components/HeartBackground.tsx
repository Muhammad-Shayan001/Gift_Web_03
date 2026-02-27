import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const Heart = ({ delay, left, size, duration }: { delay: number, left: string, size: number, duration: number }) => {
  return (
    <motion.div
      initial={{ y: '110vh', opacity: 0, scale: 0 }}
      animate={{ 
        y: '-10vh', 
        opacity: [0, 0.6, 0.6, 0],
        scale: [0, 1, 1, 0.5],
        rotate: [0, 45, -45, 0]
      }}
      transition={{ 
        duration: duration, 
        repeat: Infinity, 
        delay: delay,
        ease: "linear"
      }}
      className="absolute pointer-events-none"
      style={{ left, width: size, height: size }}
    >
      <svg viewBox="0 0 32 32" fill="currentColor" className="text-romantic-pink/30">
        <path d="M16 28.5L14.1 26.75C7.35 20.6 3 16.65 3 11.85C3 7.85 6.15 4.7 10.15 4.7C12.4 4.7 14.55 5.75 16 7.4C17.45 5.75 19.6 4.7 21.85 4.7C25.85 4.7 29 7.85 29 11.85C29 16.65 24.65 20.6 17.9 26.75L16 28.5Z" />
      </svg>
    </motion.div>
  );
};

export const HeartBackground = () => {
  const [hearts, setHearts] = useState<{ id: number; delay: number; left: string; size: number; duration: number }[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 20,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 15
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-romantic-gradient opacity-50" />
      {hearts.map(heart => (
        <Heart key={heart.id} {...heart} />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,133,162,0.05)_0%,transparent_70%)]" />
    </div>
  );
};
