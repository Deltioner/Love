"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Memories', href: '/memories' },
  { name: 'Photos', href: '/photos' },
  { name: 'Places', href: '/places' },
];

export default function Navbar() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50">
      <ul className="flex items-center gap-2 p-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full shadow-2xl">
        {navItems.map((item, index) => (
          <li key={item.name} className="relative">
            <Link
              href={item.href}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative z-10 px-6 py-2 block text-sm font-medium text-white transition-colors duration-300"
            >
              {item.name}
            </Link>

            {/* The Liquid Background Pill */}
            {hoveredIndex === index && (
              <motion.span
                layoutId="liquid-pill"
                className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-400 rounded-full z-0"
                transition={{
                  type: "spring",
                  bounce: 0.4,
                  duration: 0.6
                }}
              />
            )}
          </li>
        ))}
      </ul>
    </nav>

    
  );
  
}
