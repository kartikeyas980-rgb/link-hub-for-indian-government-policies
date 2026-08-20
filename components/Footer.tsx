'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Activity, Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Jobs', href: '/jobs' },
    { label: 'Schemes', href: '/schemes' },
    { label: 'Education', href: '/education' },
    { label: 'Health', href: '/health' },
    { label: 'Agriculture', href: '/agriculture' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="bg-white text-green-900 py-12 px-6 md:px-16 border-t border-green-200 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8"
      >
        {/* Logo & Description */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 mb-4">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-lg blur opacity-60" />
              <div className="relative bg-white rounded-lg p-2">
                <Activity size={24} className="text-green-600" />
              </div>
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent">
              InfoTech
            </span>
          </motion.div>
          <p className="text-gray-600 text-sm md:text-base max-w-xs">
            AI-Powered Government Resource Classifier — intelligently categorizing schemes and job openings for instant discovery.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-semibold mb-4 text-green-700">Quick Links</h3>
          <ul className="space-y-2 text-gray-600 text-sm md:text-base">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-green-600 transition flex items-center gap-1.5">
                  <span className="w-1 h-1 bg-green-400 rounded-full" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-semibold mb-4 text-green-700">Contact Us</h3>
          <ul className="space-y-3 text-gray-600 text-sm md:text-base">
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-green-500 shrink-0" />
              <span>support@infotech.gov.in</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-green-500 shrink-0" />
              <span>+91 1800-123-4567</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-green-500 shrink-0" />
              <span>New Delhi, India</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-semibold mb-4 text-green-700">Follow Us</h3>
          <div className="flex gap-3">
            {[
              { icon: FaFacebook, href: '#', hoverColor: 'hover:text-blue-600' },
              { icon: FaTwitter, href: '#', hoverColor: 'hover:text-blue-400' },
              { icon: FaInstagram, href: '#', hoverColor: 'hover:text-pink-500' },
              { icon: FaLinkedinIn, href: '#', hoverColor: 'hover:text-blue-700' },
              { icon: FaYoutube, href: '#', hoverColor: 'hover:text-red-500' },
            ].map(({ icon: Icon, href, hoverColor }) => (
              <motion.a
                key={href}
                href={href}
                whileHover={{ scale: 1.2 }}
                className={`text-green-600 ${hoverColor} transition p-2 bg-green-50 rounded-lg hover:bg-green-100`}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-4 text-center md:text-left">
            Stay updated with latest schemes & jobs
          </p>
        </div>
      </motion.div>

      {/* Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="text-center text-gray-400 mt-8 border-t border-green-100 pt-4 text-sm"
      >
        &copy; {new Date().getFullYear()} InfoTech — AI-Powered Government Resource Classifier. All rights reserved.
      </motion.div>
    </footer>
  );
}
