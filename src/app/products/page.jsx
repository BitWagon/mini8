"use client";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";

const products = [
  {
    name: "Reusable Water Bottle",
    description: "Eco-friendly stainless steel bottle for daily hydration.",
    image: "https://images.pexels.com/photos/5274533/pexels-photo-5274533.jpeg?_gl=1*1p3u7h2*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2MDAyJGo0MiRsMCRoMA..",
    link: "#",
  },
  {
    name: "Organic Cotton Tote Bag",
    description: "Sustainable shopping bag made from 100% organic cotton.",
    image: "https://images.pexels.com/photos/3850494/pexels-photo-3850494.jpeg?_gl=1*155z40m*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2MTAwJGo1OSRsMCRoMA..",
    link: "#",
  },
  {
    name: "Solar-Powered Lantern",
    description: "Portable lantern powered by renewable solar energy.",
    image: "https://images.pexels.com/photos/4061454/pexels-photo-4061454.jpeg?_gl=1*1o1v5cb*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2MTY1JGo2MCRsMCRoMA..",
    link: "#",
  },
  {
    name: "Bamboo Toothbrush",
    description: "Biodegradable bamboo toothbrush for a plastic-free smile.",
    image: "https://images.pexels.com/photos/4202926/pexels-photo-4202926.jpeg?_gl=1*1qvcwgr*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2MjQ1JGo0MiRsMCRoMA..",
    link: "#",
  },
  {
    name: "Eco-Friendly Notebook",
    description: "Recycled paper notebook for sustainable note-taking.",
    image: "https://images.pexels.com/photos/8250982/pexels-photo-8250982.jpeg?_gl=1*ugh9l8*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2MjgzJGo0JGwwJGgw",
    link: "#",
  },
  {
    name: "Reusable Coffee Cup",
    description: "Stylish, eco-friendly coffee cup for your daily brew.",
    image: "https://images.pexels.com/photos/12314171/pexels-photo-12314171.jpeg?_gl=1*js1k0j*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2MzQ2JGo2MCRsMCRoMA..",
    link: "#",
  },
];

export default function ProductsPage() {
  return (
    <main className="bg-gradient-to-b from-green-50 via-white to-green-100 text-gray-900">

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center text-center px-6 bg-green-600 text-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl space-y-6"
        >
          <ShoppingBag className="w-12 h-12 mx-auto text-yellow-300" />
          <h1 className="text-4xl md:text-5xl font-bold">Eco-Friendly Products</h1>
          <p className="text-lg text-green-100">
            Explore sustainable items designed for a greener lifestyle.
          </p>
        </motion.div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-green-800 mb-10 text-center"
        >
          Featured Products
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-green-800">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mt-2">{product.description}</p>
                <Link
                  href={product.link}
                  className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-700 transition"
                >
                  Buy Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
