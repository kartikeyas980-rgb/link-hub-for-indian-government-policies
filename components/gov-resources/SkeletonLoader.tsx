'use client';

import { motion } from 'framer-motion';

interface SkeletonLoaderProps {
  count?: number;
  type?: 'card' | 'text' | 'list';
}

export default function SkeletonLoader({ count = 3, type = 'card' }: SkeletonLoaderProps) {
  const shimmerVariants = {
    shimmer: {
      backgroundPosition: ['200% 0', '-200% 0'],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'linear',
      },
    },
  };

  if (type === 'card') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(count)].map((_, i) => (
          <motion.div
            key={i}
            className="bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 rounded-2xl p-6 h-80"
            variants={shimmerVariants}
            animate="shimmer"
            style={{ backgroundSize: '200% 100%' }}
          >
            <div className="space-y-4">
              <div className="h-6 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-full" />
              <div className="h-4 bg-gray-200 rounded w-5/6" />
              <div className="pt-4 space-y-3">
                <div className="h-3 bg-gray-200 rounded" />
                <div className="h-3 bg-gray-200 rounded w-4/5" />
              </div>
              <div className="flex gap-2 pt-6">
                <div className="h-8 bg-gray-200 rounded flex-1" />
                <div className="h-8 bg-gray-200 rounded flex-1" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="space-y-4">
        {[...Array(count)].map((_, i) => (
          <motion.div
            key={i}
            className="bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 rounded-xl p-6"
            variants={shimmerVariants}
            animate="shimmer"
            style={{ backgroundSize: '200% 100%' }}
          >
            <div className="flex items-start gap-4">
              <div className="w-3 h-3 bg-gray-200 rounded-full mt-2 shrink-0" />
              <div className="flex-1 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-200 rounded w-4/5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  // text type
  return (
    <div className="space-y-4">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          className="space-y-3"
          variants={shimmerVariants}
          animate="shimmer"
        >
          <div
            className="h-4 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 rounded"
            style={{ backgroundSize: '200% 100%' }}
          />
          <div
            className="h-4 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 rounded w-5/6"
            style={{ backgroundSize: '200% 100%' }}
          />
        </motion.div>
      ))}
    </div>
  );
}
