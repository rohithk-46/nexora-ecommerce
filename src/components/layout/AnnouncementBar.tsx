import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const ANNOUNCEMENTS = [
  'Complimentary express shipping on orders over $100',
  'Seasonal Event: Use code NEXORA10 for 10% off your order',
  'New Winter Studio Collection — Curated essentials now live',
  '30-day effortless returns on every NEXORA purchase',
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden bg-[#141413] text-white">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-center px-4 text-center text-xs font-medium tracking-wide">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2"
          >
            <Sparkles className="h-3 w-3 text-[#d99b7e] shrink-0" />
            <span>{ANNOUNCEMENTS[index]}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
