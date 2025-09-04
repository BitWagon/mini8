"use client";
import { motion } from "framer-motion";
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#153243] via-[#284b63] text-white py-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-[#f4f9e9]" />
            <h2 className="text-2xl font-bold">EcoHaven</h2>
          </div>
          <p className="text-gray-200 text-sm">
            Building a sustainable future through eco-friendly living,
            green products, and community-driven projects.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-200">
            <li><Link href="/" className="hover:text-yellow-300 transition">Home</Link></li>
            <li><Link href="/products" className="hover:text-yellow-300 transition">Products</Link></li>
            <li><Link href="/tips" className="hover:text-yellow-300 transition">Sustainable Tips</Link></li>
            <li><Link href="/community" className="hover:text-yellow-300 transition">Community</Link></li>
            <li><Link href="/about" className="hover:text-yellow-300 transition">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-yellow-300 transition">Contact</Link></li>
          </ul>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-yellow-300" /> info@ecohaven.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} className="text-yellow-300" /> +123 456 789
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={18} className="text-yellow-300" /> Green Street, Earth City
            </li>
          </ul>
        </motion.div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4">
            <Link href="#" className="p-2 rounded-full bg-green-500 hover:bg-yellow-300 transition">
              <Facebook className="w-5 h-5" />
            </Link>
            <Link href="#" className="p-2 rounded-full bg-green-500 hover:bg-yellow-300 transition">
              <Twitter className="w-5 h-5" />
            </Link>
            <Link href="#" className="p-2 rounded-full bg-green-500 hover:bg-yellow-300 transition">
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-10 border-t border-green-500 pt-4 text-center text-gray-300 text-sm"
      >
        © {new Date().getFullYear()} EcoHaven. All rights reserved. 🌍
      </motion.div>
    </footer>
  );
}
