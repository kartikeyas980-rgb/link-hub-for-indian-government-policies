'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Calendar, Users, IndianRupee, Building2, ChevronDown, Tag } from 'lucide-react';
import { type GovResource } from '@/data/govResources';

const categoryStyles: Record<string, { badge: string; dot: string; label: string; glow: string }> = {
  scheme: { badge: 'bg-emerald-100 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500', label: 'Scheme', glow: 'hover:shadow-emerald-500/20' },
  job: { badge: 'bg-green-100 text-green-700 border-green-200', dot: 'bg-green-500', label: 'Job', glow: 'hover:shadow-green-500/20' },
};

const subcategoryStyles: Record<string, { badge: string; gradient: string }> = {
  education: { badge: 'bg-amber-100 text-amber-700 border-amber-200', gradient: 'from-amber-400 to-yellow-500' },
  health: { badge: 'bg-rose-100 text-rose-700 border-rose-200', gradient: 'from-rose-400 to-red-500' },
  agriculture: { badge: 'bg-green-100 text-green-700 border-green-200', gradient: 'from-green-400 to-emerald-500' },
  others: { badge: 'bg-gray-100 text-gray-700 border-gray-200', gradient: 'from-gray-400 to-slate-500' },
};

export default function ResourceCard({ resource }: { resource: GovResource }) {
  const [expanded, setExpanded] = useState(false);
  const catStyle = categoryStyles[resource.category] || categoryStyles.scheme;
  const subStyle = subcategoryStyles[resource.subcategory] || subcategoryStyles.others;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <motion.div
      layout
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`group bg-white/80 backdrop-blur-sm rounded-2xl border border-green-100 shadow-sm hover:shadow-2xl ${catStyle.glow} transition-all duration-500 overflow-hidden hover:-translate-y-1`}
      whileHover={{ scale: 1.02 }}
    >
      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-emerald-400"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
      />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <motion.div
              className={`w-3 h-3 rounded-full shrink-0 ${catStyle.dot}`}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base leading-snug group-hover:text-green-700 transition-colors">
              {resource.name}
            </h3>
          </div>
          <div className="flex gap-1.5 shrink-0">
            <motion.span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${catStyle.badge}`}
              whileHover={{ scale: 1.05 }}
            >
              {catStyle.label}
            </motion.span>
            <motion.span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize ${subStyle.badge}`}
              whileHover={{ scale: 1.05 }}
            >
              {resource.subcategory}
            </motion.span>
          </div>
        </div>

        <p className={`text-sm text-gray-500 leading-relaxed group-hover:text-gray-600 transition-colors ${expanded ? '' : 'line-clamp-2'}`}>
          {resource.description}
        </p>

        <AnimatePresence mode="wait">
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-2.5 text-sm border-t border-green-50/50 pt-4">
                {resource.eligibility && (
                  <motion.div
                    className="flex items-start gap-2.5"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Users size={14} className="text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-600">
                      <strong className="text-gray-800">Eligibility:</strong> {resource.eligibility}
                    </span>
                  </motion.div>
                )}
                {resource.salaryOrGrants && (
                  <motion.div
                    className="flex items-start gap-2.5"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    <IndianRupee size={14} className="text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-600">
                      <strong className="text-gray-800">{resource.category === 'job' ? 'Salary:' : 'Grant:'}</strong> {resource.salaryOrGrants}
                    </span>
                  </motion.div>
                )}
                {resource.deadline && (
                  <motion.div
                    className="flex items-start gap-2.5"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Calendar size={14} className="text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-600">
                      <strong className="text-gray-800">Deadline:</strong> {resource.deadline}
                    </span>
                  </motion.div>
                )}
                <motion.div
                  className="flex items-start gap-2.5"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <Building2 size={14} className="text-green-400 mt-0.5 shrink-0" />
                  <span className="text-gray-600">
                    <strong className="text-gray-800">Source:</strong> {resource.source}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-green-50/50">
          <motion.button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-xs font-medium text-green-600 hover:text-green-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Tag size={12} />
            {expanded ? 'Show less' : 'View details'}
            <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown size={12} />
            </motion.span>
          </motion.button>
          <motion.a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs font-medium text-green-600 hover:text-green-700 transition-colors group/link"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Visit site
            <motion.div animate={{ x: [0, 3, 0], y: [0, -3, 0] }} transition={{ duration: 0.8, repeat: Infinity }}>
              <ExternalLink size={11} />
            </motion.div>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

