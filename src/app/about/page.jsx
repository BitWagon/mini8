"use client";
import { motion } from "framer-motion";
import { Leaf, Globe2, Heart, Recycle, Sun, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="bg-gradient-to-b from-green-50 via-white to-green-100 text-gray-900">

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center text-center px-6 bg-green-700 text-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl space-y-6"
        >
          <Leaf className="w-12 h-12 mx-auto text-yellow-300" />
          <h1 className="text-4xl md:text-5xl font-bold">About EcoHaven</h1>
          <p className="text-lg text-green-100">
            Building a greener tomorrow, together. 🌍
          </p>
        </motion.div>
      </section>

      {/* What We Do Section (New) */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold text-green-800 mb-12"
        >
          What We Do
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white shadow-md rounded-2xl p-6 space-y-4"
          >
            <Recycle className="w-10 h-10 mx-auto text-green-600" />
            <h3 className="text-lg font-semibold text-green-700">Eco-Friendly Products</h3>
            <p className="text-gray-600 text-sm">
              We highlight sustainable alternatives like reusable goods, 
              organic clothing, and renewable energy gadgets.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white shadow-md rounded-2xl p-6 space-y-4"
          >
            <Sun className="w-10 h-10 mx-auto text-green-600" />
            <h3 className="text-lg font-semibold text-green-700">Sustainable Living Tips</h3>
            <p className="text-gray-600 text-sm">
              Through blogs and guides, we inspire people to recycle, 
              save energy, and live more eco-consciously.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white shadow-md rounded-2xl p-6 space-y-4"
          >
            <Users className="w-10 h-10 mx-auto text-green-600" />
            <h3 className="text-lg font-semibold text-green-700">Community Projects</h3>
            <p className="text-gray-600 text-sm">
              From tree planting to beach cleanups, we connect 
              people through impactful eco-initiatives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Behind EcoHaven */}
      <section className="py-16 px-6 bg-green-50">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center space-y-6"
        >
          <Globe2 className="w-12 h-12 mx-auto text-green-700" />
          <h2 className="text-3xl font-bold text-green-800">Our Story</h2>
          <p className="text-gray-700 leading-relaxed">
            EcoHaven was born out of a passion for sustainability and the 
            urgent need to protect our planet. What started as a small 
            community initiative has grown into a global movement dedicated 
            to spreading eco-awareness, promoting sustainable products, 
            and empowering people to take action.  
          </p>
          <p className="text-gray-700 leading-relaxed">
            With every step we take, we aim to create a safe haven for both 
            nature and humanity—an EcoHaven for all.
          </p>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold text-green-800 mb-12"
        >
          Our Core Values
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white shadow-md rounded-2xl p-6 space-y-4"
          >
            <Leaf className="w-10 h-10 mx-auto text-green-600" />
            <h3 className="text-lg font-semibold text-green-700">Sustainability</h3>
            <p className="text-gray-600 text-sm">
              Promoting eco-friendly habits and practices in daily life.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white shadow-md rounded-2xl p-6 space-y-4"
          >
            <Globe2 className="w-10 h-10 mx-auto text-green-600" />
            <h3 className="text-lg font-semibold text-green-700">Community</h3>
            <p className="text-gray-600 text-sm">
              Connecting people worldwide through shared eco-projects.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white shadow-md rounded-2xl p-6 space-y-4"
          >
            <Heart className="w-10 h-10 mx-auto text-green-600" />
            <h3 className="text-lg font-semibold text-green-700">Compassion</h3>
            <p className="text-gray-600 text-sm">
              Caring for nature, people, and future generations.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
