import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

interface MemoryCardProps {
  title: string;
  date: string;
  description: string;
  imageUrl: string;
  index: number;
}

export const MemoryCard: React.FC<MemoryCardProps> = ({ title, date, description, imageUrl, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      whileHover={{ y: -10 }}
      className="group relative aspect-[3/4] overflow-hidden rounded-2xl glass cursor-pointer"
    >
      <div className="absolute inset-0">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
      </div>

      <div className="absolute inset-0 flex flex-col justify-end p-6 text-left">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 + 0.3 }}
        >
          <span className="text-xs font-medium uppercase tracking-widest text-romantic-pink/80 mb-2 block">
            {date}
          </span>
          <h3 className="font-serif text-2xl font-bold text-white mb-2 group-hover:text-romantic-pink transition-colors">
            {title}
          </h3>
          <p className="text-sm text-white/70 line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {description}
          </p>
        </motion.div>
      </div>

      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <Heart className="text-romantic-pink fill-romantic-pink w-6 h-6" />
      </div>
    </motion.div>
  );
};
