"use client";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const tips = [
  {
    title: "10 Easy Recycling Hacks for Your Home",
    category: "Lifestyle",
    description: "Learn how to recycle effectively with these simple at-home hacks.",
    image: "https://images.pexels.com/photos/7219600/pexels-photo-7219600.jpeg?_gl=1*1vw99ti*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2NDM2JGo1OSRsMCRoMA..",
    link: "#",
  },
  {
    title: "DIY Eco-Friendly Cleaning Products",
    category: "Lifestyle",
    description: "Make your own natural cleaners using ingredients from your kitchen.",
    image: "https://images.pexels.com/photos/4406796/pexels-photo-4406796.jpeg?_gl=1*1h1u5ju*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2NTA2JGo2MCRsMCRoMA..",
    link: "#",
  },
  {
    title: "Top 5 Energy-Saving Gadgets",
    category: "Energy",
    description: "Cut down on bills and carbon emissions with these smart devices.",
    image: "https://images.pexels.com/photos/30825845/pexels-photo-30825845.jpeg?_gl=1*182y5ju*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2NTgzJGo0NSRsMCRoMA..",
    link: "#",
  },
  {
    title: "Eco-Friendly Travel Essentials",
    category: "Travel",
    description: "Pack light and green with reusable and sustainable travel items.",
    image: "https://images.pexels.com/photos/16690692/pexels-photo-16690692.jpeg?_gl=1*p13b8w*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2NjY3JGo1OSRsMCRoMA..",
    link: "#",
  },
  {
    title: "Plant-Based Meals for Beginners",
    category: "Food",
    description: "Simple and delicious recipes to start your plant-based journey.",
    image: "https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?_gl=1*1ou4ly4*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2NzA3JGoxOSRsMCRoMA..",
    link: "#",
  },
];

const categories = ["All", "Lifestyle", "Food", "Energy", "Travel"];

export default function TipsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTips =
    activeCategory === "All"
      ? tips
      : tips.filter((tip) => tip.category === activeCategory);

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
          <h1 className="text-4xl md:text-5xl font-bold">
            Sustainable Living Tips
          </h1>
          <p className="text-lg text-green-100">
            Discover eco-hacks, lifestyle tips, and ways to reduce your carbon footprint.
          </p>
        </motion.div>
      </section>

      {/* Categories */}
      <section className="py-8 px-6 max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-green-600 text-white shadow"
                  : "bg-green-100 text-green-800 hover:bg-green-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="pb-16 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {filteredTips.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={tip.image}
                alt={tip.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <span className="text-xs font-semibold text-green-600 uppercase">
                  {tip.category}
                </span>
                <h3 className="text-lg font-semibold text-green-800 mt-2">
                  {tip.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2">{tip.description}</p>
                <Link
                  href={tip.link}
                  className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-700 transition"
                >
                  Read More
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
