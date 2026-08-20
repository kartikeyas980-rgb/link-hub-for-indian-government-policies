'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import Link from 'next/link';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  href: string;
  count?: number;
  index?: number;
}

export default function AnimatedFeatureCard({
  icon: Icon,
  title,
  description,
  gradient,
  href,
  count,
  index = 0,
}: FeatureCardProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
      },
    },
  };

  return (
    <Link href={href}>
      <motion.div
        className="group relative h-full"
        variants={containerVariants}
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Animated glow background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Card */}
        <div className="relative bg-white/80 backdrop-blur-xl border border-green-100 rounded-2xl p-6 sm:p-8 h-full hover:border-green-300 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/10">
          {/* Top accent line */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-t-2xl"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />

          {/* Icon container */}
          <motion.div
            className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${gradient} mb-4`}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            <Icon size={24} className="text-white" />
          </motion.div>

          {/* Content */}
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
            {title}
          </h3>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2 group-hover:text-gray-700 transition-colors">
            {description}
          </p>

          {/* Count badge */}
          {typeof count === 'number' && (
            <motion.div
              className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-3 py-1"
              initial={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring' }}
            >
              <span className="text-green-700 font-bold text-sm">{count}</span>
              <span className="text-green-600 text-xs font-medium">resources</span>
            </motion.div>
          )}

          {/* Arrow indicator */}
          <motion.div
            className="absolute right-6 bottom-6 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity"
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </Link>
  );
}
