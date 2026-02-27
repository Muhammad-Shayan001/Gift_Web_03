import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Gift, Heart } from 'lucide-react';

export const Surprise = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleSurprise = () => {
    setIsRevealed(true);
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-20">
      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.button
            key="button"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 133, 162, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSurprise}
            className="px-12 py-6 bg-romantic-pink text-white rounded-full font-bold text-xl flex items-center space-x-3 shadow-lg transition-all"
          >
            <Gift className="w-6 h-6" />
            <span>Click for Surprise 🎁</span>
          </motion.button>
        ) : (
          <motion.div
            key="message"
            initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            className="text-center space-y-6"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="inline-block"
            >
              <Heart className="w-24 h-24 text-romantic-pink fill-romantic-pink" />
            </motion.div>
            <h2 className="font-romantic text-6xl md:text-8xl text-white text-glow">
              I Love You Forever ❤️
            </h2>
            <p className="text-xl text-white/60 font-light tracking-widest uppercase">
              Happy Birthday, My Everything
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
