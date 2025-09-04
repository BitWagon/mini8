"use client";
import { motion } from "framer-motion";
import { Leaf, ShoppingBag, BookOpen, Users } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="bg-gradient-to-b from-green-50 via-white to-green-100 text-gray-900">

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl space-y-6"
        >
          <Leaf className="w-12 h-12 text-green-600 mx-auto" />
          <h1 className="text-4xl md:text-6xl font-bold text-green-800">
            Welcome to EcoHaven 🌱
          </h1>
          <p className="text-lg text-gray-700">
            Discover eco-friendly products, green living tips, and join hands with our community for a sustainable future.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/products"
              className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition"
            >
              Explore Products
            </Link>
            <Link
              href="/community"
              className="bg-[#b4b8ab] text-green-900 px-6 py-3 rounded-full font-semibold hover:bg-[#e8e8e8] transition"
            >
              Join Community
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Eco-Friendly Products Preview */}
      <section className="py-16 px-6 max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-green-800 mb-10"
        >
          Eco-Friendly Products
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Reusable Bottle", "Organic Cotton Bag", "Solar Lantern"].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition"
            >
              <ShoppingBag className="w-10 h-10 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg">{item}</h3>
              <p className="text-sm text-gray-600 mt-2">
                Sustainable and eco-conscious choice for everyday living.
              </p>
            </motion.div>
          ))}
        </div>
        <Link
          href="/products"
          className="inline-block mt-8 bg-green-600 text-white px-6 py-2 rounded-full font-medium hover:bg-green-700 transition"
        >
          View All Products
        </Link>
      </section>

      {/* Sustainable Living Tips */}
      <section className="py-16 px-6 bg-green-50">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-green-800 mb-10"
          >
            Sustainable Living Tips
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["Reduce Plastic", "Eco-Friendly Travel", "Green Energy"].map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
              >
                <BookOpen className="w-10 h-10 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lg">{tip}</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Learn simple and impactful ways to live sustainably every day.
                </p>
              </motion.div>
            ))}
          </div>
          <Link
            href="/tips"
            className="inline-block mt-8 bg-green-600 text-white px-6 py-2 rounded-full font-medium hover:bg-green-700 transition"
          >
            Read More Tips
          </Link>
        </div>
      </section>

      {/* Community Projects */}
      <section className="py-16 px-6 max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-green-800 mb-10"
        >
          Community Projects
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Tree Planting Drive", "Beach Cleanup", "Recycling Workshop"].map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition"
            >
              <Users className="w-10 h-10 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg">{project}</h3>
              <p className="text-sm text-gray-600 mt-2">
                Join hands with our community to make a real-world eco impact.
              </p>
            </motion.div>
          ))}
        </div>
        <Link
          href="/community"
          className="inline-block mt-8 bg-green-600 text-white px-6 py-2 rounded-full font-medium hover:bg-green-700 transition"
        >
          Explore Projects
        </Link>
      </section>
    </main>
  );
}
