'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Briefcase, Gift, GraduationCap, Heart, Sprout, Ellipsis, ShieldCheck,
  Activity, Database, Target, Zap, ArrowRight, ChevronRight, Sparkles
} from 'lucide-react';
import { govResources } from '@/data/govResources';
import { fetchPythonClassifierResult } from '@/lib/pythonClassifier';

const heroSlides = [
  {
    title: 'Discover Government Resources',
    subtitle: 'Simplified for You',
    description: 'AI-powered classification of thousands of government schemes and job openings across Indian ministries.',
    gradient: 'from-green-400 via-emerald-500 to-teal-500',
    icon: '🏛',
    cta: 'Explore Resources',
    ctaHref: '/jobs',
  },
  {
    title: 'Smart AI Classification',
    subtitle: 'Powered by Python + scikit-learn',
    description: 'Our sklearn ML classifiers (Logistic Regression, Naive Bayes, KNN) automatically categorize resources into schemes and jobs across 6 categories.',
    gradient: 'from-emerald-500 via-green-400 to-cyan-500',
    icon: '🤖',
    cta: 'See How It Works',
    ctaHref: '/admin',
  },
  {
    title: 'Your Gateway to Opportunities',
    subtitle: 'Schemes & Jobs Hub',
    description: 'From education and health to agriculture and employment — find every government opportunity in one place.',
    gradient: 'from-teal-400 via-emerald-500 to-green-500',
    icon: '🌟',
    cta: 'Get Started',
    ctaHref: '/schemes',
  },
];

const sections = [
  { href: '/jobs', label: 'Jobs', description: 'Government job openings across all sectors', icon: Briefcase, gradient: 'from-emerald-400 to-green-500' },
  { href: '/schemes', label: 'Schemes', description: 'Welfare schemes and government programs', icon: Gift, gradient: 'from-green-400 to-emerald-500' },
  { href: '/education', label: 'Education', description: 'Scholarships, fellowships & teaching jobs', icon: GraduationCap, gradient: 'from-teal-400 to-green-500' },
  { href: '/health', label: 'Health', description: 'Health schemes & medical job openings', icon: Heart, gradient: 'from-green-400 to-teal-500' },
  { href: '/agriculture', label: 'Agriculture', description: 'Farming schemes & agriculture jobs', icon: Sprout, gradient: 'from-emerald-500 to-green-600' },
  { href: '/others', label: 'Others', description: 'Other schemes and miscellaneous jobs', icon: Ellipsis, gradient: 'from-green-500 to-emerald-600' },
];

const features = [
  {
    title: 'AI-Powered Classification',
    description: 'Our Python sklearn engine automatically categorizes resources into schemes and jobs with high accuracy.',
    gradient: 'from-green-400 to-emerald-600', icon: '🧠',
  },
  {
    title: 'Smart Search & Discovery',
    description: 'Find exactly what you need with intelligent search across all government resources.',
    gradient: 'from-emerald-400 to-teal-600', icon: '🔍',
  },
  {
    title: 'Real-time Updates',
    description: 'Stay informed with the latest scheme announcements and job openings from Indian ministries.',
    gradient: 'from-teal-400 to-green-600', icon: '⚡',
  },
  {
    title: 'Comprehensive Coverage',
    description: 'Covering education, health, agriculture, employment, and more government sectors.',
    gradient: 'from-green-500 to-emerald-700', icon: '🌐',
  },
];

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [pyAccuracy, setPyAccuracy] = useState<string>('...');
  const [pyCatAcc, setPyCatAcc] = useState<string>('...');
  const [pySubAcc, setPySubAcc] = useState<string>('...');

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetchPythonClassifierResult().then(result => {
      if (result.models.length > 0) {
        const nbModel = result.models.find(m => m.name.toLowerCase().includes('naive'));
        const lrModel = result.models.find(m => m.name.toLowerCase().includes('logistic'));
        const bestModel = lrModel || nbModel || result.models[0];
        const avgAcc = (bestModel.cv_category_mean + bestModel.cv_subcategory_mean) / 2;
        setPyAccuracy((avgAcc * 100).toFixed(1));
        setPyCatAcc((bestModel.cv_category_mean * 100).toFixed(1));
        setPySubAcc((bestModel.cv_subcategory_mean * 100).toFixed(1));
      }
    });
  }, []);

  const stats = useMemo(() => {
    const bySub: Record<string, number> = {};
    const byCat: Record<string, number> = {};
    govResources.forEach(r => {
      bySub[r.subcategory] = (bySub[r.subcategory] || 0) + 1;
      byCat[r.category] = (byCat[r.category] || 0) + 1;
    });
    return { bySub, byCat, total: govResources.length };
  }, []);

  const sectionsWithCounts = sections.map(s => ({
    ...s,
    count: stats.bySub[s.label.toLowerCase()] || 0,
  }));

  return (
    <div>
      <div className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 md:px-16 bg-gray-50">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-6xl items-center gap-10">
          <div className="relative flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={heroIndex}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 bg-green-100 border border-green-200 rounded-full px-4 py-1.5 mb-6">
                  <Sparkles size={14} className="text-green-600" />
                  <span className="text-green-700 text-xs font-semibold tracking-wider">AI-POWERED DISCOVERY</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-green-700 leading-tight">
                  {heroSlides[heroIndex].title}
                </h1>
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mt-2">
                  {heroSlides[heroIndex].subtitle}
                </h2>
                <p className="text-gray-600 mt-4 text-base sm:text-lg max-w-xl">
                  {heroSlides[heroIndex].description}
                </p>
                <Link href={heroSlides[heroIndex].ctaHref}>
                  <motion.button
                    className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl text-base font-semibold shadow-lg hover:shadow-xl transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {heroSlides[heroIndex].cta}
                    <ArrowRight size={18} />
                  </motion.button>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative flex justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={heroIndex}
                className={`relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 sm:border-8 border-green-400 shadow-2xl bg-gradient-to-br ${heroSlides[heroIndex].gradient}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.8 }}
                style={{
                  backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25) 0%, transparent 50%), radial-gradient(circle at 70% 70%, rgba(255,255,255,0.1) 0%, transparent 50%)`
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-7xl sm:text-8xl md:text-9xl opacity-90 drop-shadow-lg select-none">
                    {heroSlides[heroIndex].icon}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-16 px-6 md:px-16">
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-green-700 mb-4 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Why InfoTech? 🚀
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-gray-600 text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          We empower citizens with AI-driven tools to discover and access government resources effortlessly.
        </motion.p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
        >
          {features.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg flex flex-col md:flex-row items-center gap-6 border-l-4 border-green-500 hover:shadow-xl transition-all duration-300 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.div
                className={`w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-green-400 shadow-md shrink-0 bg-gradient-to-br ${item.gradient} flex items-center justify-center`}
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.3 }}
                style={{
                  backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)`
                }}
              >
                <span className="text-4xl md:text-5xl select-none drop-shadow-lg">{item.icon}</span>
              </motion.div>
              <div className="text-center md:text-left">
                <h2 className="text-xl font-bold text-green-700">{item.title}</h2>
                <p className="text-gray-600 mt-2 text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="bg-white py-16 px-6 md:px-16">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4 text-green-700"
        >
          Browse by Category
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center text-base text-gray-600 max-w-2xl mx-auto mb-10"
        >
          AI-classified resources across all government sectors for easy discovery.
        </motion.p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-6xl mx-auto max-w-6xl">
          {sectionsWithCounts.map((section, index) => (
            <motion.div
              key={section.href}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all"
            >
              <Link href={section.href}>
                <motion.div
                  className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${section.gradient} mb-4`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <section.icon size={24} className="text-white" />
                </motion.div>
                <h2 className="text-xl font-bold text-green-700 mb-2">{section.label}</h2>
                <p className="text-gray-600 text-sm mb-4">{section.description}</p>
                {section.count > 0 && (
                  <div className="inline-flex items-center gap-1.5 bg-green-50 border border-green-200 rounded-full px-3 py-1">
                    <span className="text-green-700 font-bold text-sm">{section.count}</span>
                    <span className="text-green-600 text-xs">resources</span>
                  </div>
                )}
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700 transition-colors bg-green-50 hover:bg-green-100 px-5 py-2.5 rounded-xl"
          >
            <ShieldCheck size={16} />
            Admin & Analytics
            <ChevronRight size={16} />
          </Link>
        </motion.div>
      </div>

      <div className="bg-gray-50 py-16 px-6 md:px-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">Our Impact</h2>
          <p className="text-lg text-gray-600">Trusted platform for discovering government opportunities</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { value: stats.total, label: 'Total Resources', icon: Database, color: 'from-green-400 to-emerald-500' },
            { value: stats.byCat.scheme || 0, label: 'Schemes', icon: Gift, color: 'from-emerald-400 to-teal-500' },
            { value: stats.byCat.job || 0, label: 'Jobs', icon: Briefcase, color: 'from-green-500 to-emerald-600' },
            { value: `${pyAccuracy}%`, label: 'Python CV Accuracy', icon: Zap, color: 'from-teal-400 to-green-500' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl transition-all"
              whileHover={{ y: -5 }}
            >
              <motion.div
                className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-3`}
                whileHover={{ rotate: 12 }}
              >
                <stat.icon size={22} className="text-white" />
              </motion.div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="py-16 px-6 md:px-16 max-w-6xl mx-auto">
        <motion.div
          className="bg-gradient-to-br from-green-50 via-white to-emerald-50 border border-green-100/50 rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-start gap-6 flex-col md:flex-row">
            <div className="relative shrink-0">
              <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-xl blur opacity-30" />
              <div className="relative bg-white rounded-xl p-3">
                <Activity size={28} className="text-green-600" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 text-2xl mb-3">About InfoTech Platform</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                This platform uses <strong className="text-green-700">Python scikit-learn ML classifiers</strong> (Logistic Regression, Naive Bayes, KNN)
                trained on keyword patterns to automatically categorize government resources across the CSV dataset.
                The model achieves <strong className="text-gray-700">{pyAccuracy}% CV accuracy</strong> on category classification.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600 bg-white/80 rounded-lg p-3">
                  <Target size={14} className="text-green-500 shrink-0" />
                  <span>Python category CV: <strong>{pyCatAcc}%</strong></span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 bg-white/80 rounded-lg p-3">
                  <Target size={14} className="text-green-500 shrink-0" />
                  <span>Python subcategory CV: <strong>{pySubAcc}%</strong></span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="py-16 px-6 max-w-4xl mx-auto">
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-600 to-emerald-600 p-12 md:p-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to explore opportunities?</h2>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Start discovering thousands of government resources today with our intelligent Python-powered classifier.
            </p>
            <Link href="/jobs">
              <motion.button
                className="inline-flex items-center gap-2 bg-white text-green-600 font-bold py-3 px-8 rounded-xl hover:bg-green-50 transition-colors shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Started Now
                <ArrowRight size={18} />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
