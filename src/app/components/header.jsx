"use client";
import { motion } from "framer-motion";
import { Leaf, ShoppingBag, Users, Info, Home, BookOpen, Phone } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#153243] via-[#284b63]  to-[#153243] shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        
        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-2"
        >
          <Leaf className="w-8 h-8 text-white" />
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-wide">
            EcoHaven
          </h1>
        </motion.div>

        {/* Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <ul className="hidden md:flex items-center gap-8 text-white font-medium">
            <li>
              <Link href="/" className="flex items-center gap-1 hover:text-yellow-200 transition">
                <Home size={18} /> Home
              </Link>
            </li>
            <li>
              <Link href="/products" className="flex items-center gap-1 hover:text-yellow-200 transition">
                <ShoppingBag size={18} /> Products
              </Link>
            </li>
            <li>
              <Link href="/tips" className="flex items-center gap-1 hover:text-yellow-200 transition">
                <BookOpen size={18} /> Tips
              </Link>
            </li>
            <li>
              <Link href="/community" className="flex items-center gap-1 hover:text-yellow-200 transition">
                <Users size={18} /> Community
              </Link>
            </li>
            <li>
              <Link href="/about" className="flex items-center gap-1 hover:text-yellow-200 transition">
                <Info size={18} /> About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="flex items-center gap-1 hover:text-yellow-200 transition">
                <Phone size={18} /> Contact
              </Link>
            </li>
          </ul>
        </motion.nav>

        {/* Call to Action Button */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Link
            href="/join"
            className="hidden md:inline-block bg-yellow-300 text-green-900 px-4 py-2 rounded-full font-semibold hover:bg-yellow-400 transition"
          >
            Join Us
          </Link>
        </motion.div>
      </div>

      {/* Mobile Menu (Optional Future Update) */}
    </header>
  );
}
