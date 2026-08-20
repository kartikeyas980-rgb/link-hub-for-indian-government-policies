'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function PageHeader({
  title,
  description,
  count,
}: {
  title: string;
  description: string;
  count: number;
}) {
  return (
    <div className="relative bg-gradient-to-r from-green-700 to-emerald-700 text-white overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          className="absolute -top-16 -right-16 w-48 h-48 bg-green-500/20 rounded-full blur-3xl"
          animate={{ y: [0, -15, 0], x: [0, 8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-16 -left-16 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl"
          animate={{ y: [0, 15, 0], x: [0, -8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-8 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 text-green-200 text-xs font-medium mb-3 tracking-wider uppercase">
            <Sparkles size={14} />
            <span>InfoTech — AI Classified</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 leading-tight">
            {title}
          </h1>

          <p className="text-green-100/80 text-sm sm:text-base max-w-3xl mb-6">
            {description}
          </p>

          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
            <span className="w-2 h-2 bg-green-300 rounded-full" />
            <span className="font-bold text-white text-sm">{count}</span>
            <span className="text-green-200/80 text-xs font-medium">resources available</span>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white via-white/30 to-transparent" />
    </div>
  );
}
