import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Heart, Music, Volume2, VolumeX, ChevronDown, Sparkles } from 'lucide-react';
import { HeartBackground } from './components/HeartBackground';
import { MemoryCard } from './components/MemoryCard';
import { Gallery } from './components/Gallery';
import { Surprise } from './components/Surprise';

const memories = [
  {
    title: "Our First Date",
    date: "June 12, 2018",
    description: "The day my world changed forever. I still remember the way you smiled when we first met.",
    imageUrl: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=800&h=1000"
  },
  {
    title: "The Proposal",
    date: "August 24, 2020",
    description: "Under the starlit sky, I promised to love you for all eternity. You made me the happiest man alive.",
    imageUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800&h=1000"
  },
  {
    title: "Our Wedding Day",
    date: "May 15, 2021",
    description: "The most beautiful day of our lives. Watching you walk down the aisle was like seeing an angel.",
    imageUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800&h=1000"
  },
  {
    title: "First Anniversary",
    date: "May 15, 2022",
    description: "Celebrating one year of pure bliss. Every day with you is a new adventure.",
    imageUrl: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=800&h=1000"
  }
];

const TypingText = ({ text, delay = 0 }: { text: string, delay?: number }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let timeout: any;
    const startTyping = () => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(text.slice(0, i + 1));
        i++;
        if (i === text.length) clearInterval(interval);
      }, 50);
    };

    timeout = setTimeout(startTyping, delay * 1000);
    return () => {
      clearTimeout(timeout);
    };
  }, [text, delay]);

  return <span>{displayedText}</span>;
};

export default function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.8]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#0a0508] text-white selection:bg-romantic-pink selection:text-white">
      <HeartBackground />

      {/* Music Toggle */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed top-8 right-8 z-50 p-3 rounded-full glass hover:bg-white/10 transition-all"
        onClick={() => setIsMusicPlaying(!isMusicPlaying)}
      >
        {isMusicPlaying ? <Volume2 className="text-romantic-pink" /> : <VolumeX className="text-white/50" />}
      </motion.button>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <motion.div style={{ opacity, scale }} className="z-10 space-y-6">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
            className="inline-block p-4 rounded-full glass mb-4"
          >
            <Heart className="w-12 h-12 text-romantic-pink fill-romantic-pink" />
          </motion.div>
          
          <h1 className="font-romantic text-6xl md:text-9xl text-white text-glow leading-tight">
            Happy Birthday <br /> My Love ❤️
          </h1>
          
          <p className="text-xl md:text-2xl font-light tracking-widest text-white/70 max-w-2xl mx-auto">
            <TypingText text="You are the most precious part of my life" delay={1.5} />
          </p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            className="mt-12 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 rounded-full font-medium tracking-widest uppercase text-sm flex items-center space-x-2 mx-auto transition-all"
          >
            <span>Start the Journey</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </motion.button>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-romantic-pink/10 blur-[100px] rounded-full"
        />
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-romantic-purple/10 blur-[100px] rounded-full"
        />
      </section>

      {/* Love Message Section */}
      <section className="py-32 px-4 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          <Sparkles className="w-10 h-10 text-romantic-gold mx-auto" />
          <h2 className="font-serif text-4xl md:text-5xl italic text-white/90">
            "In your smile, I see something more beautiful than the stars."
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-romantic-pink to-transparent mx-auto" />
          <p className="text-lg md:text-xl text-white/60 leading-relaxed font-light">
            Every moment spent with you is a treasure I hold dear. Your love has transformed my life into a beautiful dream, and today, I celebrate the incredible woman you are. You are my peace, my joy, and my forever home.
          </p>
        </motion.div>
      </section>

      {/* Memory Cards Section */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="font-romantic text-5xl text-white">Our Beautiful Journey</h2>
          <p className="text-white/50 tracking-widest uppercase text-xs">Capturing moments that last forever</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {memories.map((memory, i) => (
            <MemoryCard key={i} {...memory} index={i} />
          ))}
        </div>
      </section>

      {/* Anime Love Gallery */}
      <section className="py-32 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="font-romantic text-5xl text-white">A Love Like Anime</h2>
          <p className="text-white/50 tracking-widest uppercase text-xs">Pure, magical, and timeless</p>
        </div>
        <Gallery />
      </section>

      {/* Special Message Section */}
      <section className="py-32 px-4 bg-white/[0.02] relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-12 md:p-20 rounded-[3rem] space-y-8"
          >
            <Heart className="w-12 h-12 text-romantic-pink mx-auto" />
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-white">
              To My Dearest Wife
            </h3>
            <p className="text-xl md:text-2xl text-white/80 font-light italic leading-relaxed">
              “You are not just my wife, you are my heart, my peace, my everything. Thank you for being the light in my world.”
            </p>
            <div className="pt-8">
              <span className="font-romantic text-3xl text-romantic-pink">— Forever Yours</span>
            </div>
          </motion.div>
        </div>
        
        {/* Animated Background Glow */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-romantic-pink/20 blur-[150px] rounded-full"
        />
      </section>

      {/* Final Surprise Section */}
      <section className="py-40 px-4">
        <Surprise />
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 text-center border-t border-white/5">
        <p className="text-white/30 text-sm tracking-widest uppercase">
          Made with ❤️ for the most special person in the world
        </p>
      </footer>
    </div>
  );
}
