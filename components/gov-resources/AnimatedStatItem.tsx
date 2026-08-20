'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatItemProps {
  value: string | number;
  label: string;
  icon: LucideIcon;
  color: string;
  index?: number;
}

export default function AnimatedStatItem({
  value,
  label,
  icon: Icon,
  color,
  index = 0,
}: StatItemProps) {
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.15,
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      className="relative group"
      variants={containerVariants}
      whileHover={{ scale: 1.05, y: -5 }}
    >
      {/* Background blur */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${color} rounded-2xl blur-xl opacity-10 group-hover:opacity-20 transition-opacity`}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
      />

      {/* Card */}
      <div className={`relative bg-gradient-to-br ${color} bg-opacity-5 border border-${color.split('-')[1]}-200 rounded-2xl p-6 sm:p-8 backdrop-blur-xl hover:shadow-lg transition-all duration-300`}>
        {/* Icon container */}
        <motion.div
          className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${color} mb-4`}
          whileHover={{ rotate: 12, scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <Icon size={24} className="text-white" />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <motion.div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-2">
            {value}
          </motion.div>
          <p className="text-gray-600 font-medium text-sm">{label}</p>
        </motion.div>

        {/* Animated line accent */}
        <motion.div
          className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${color} rounded-b-2xl`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        />
      </div>
    </motion.div>
  );
}
