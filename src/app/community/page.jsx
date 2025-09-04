"use client";
import { motion } from "framer-motion";
import { Users, PlusCircle } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    title: "Tree Planting Campaign",
    description: "Join us in planting 5000 trees across urban areas to fight pollution.",
    image: "https://images.pexels.com/photos/6627435/pexels-photo-6627435.jpeg?_gl=1*8a7p4s*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2NzkzJGo2MCRsMCRoMA..",
    location: "Islamabad, Pakistan",
  },
  {
    title: "Recycling Drive",
    description: "Community-wide recycling initiative to reduce plastic waste.",
    image: "https://images.pexels.com/photos/2644597/pexels-photo-2644597.jpeg?_gl=1*1ezrhuc*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2ODQzJGoxMCRsMCRoMA..",
    location: "Lahore, Pakistan",
  },
  {
    title: "Beach Cleanup",
    description: "Volunteers gather to clean beaches and protect marine life.",
    image: "https://images.pexels.com/photos/2827735/pexels-photo-2827735.jpeg?_gl=1*1b0m4tf*_ga*MTc4NzI1ODA4NC4xNzI1ODg5NTEy*_ga_8JE65Q40S6*czE3NTcwMTU5ODQkbzIzJGcxJHQxNzU3MDE2OTAxJGo2MCRsMCRoMA..",
    location: "Karachi, Pakistan",
  },
];

export default function CommunityPage() {
  const [form, setForm] = useState({ name: "", title: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", title: "", description: "" });
    // Later you can connect this with API/MongoDB to save submissions
  };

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
          <Users className="w-12 h-12 mx-auto text-yellow-300" />
          <h1 className="text-4xl md:text-5xl font-bold">Community Projects</h1>
          <p className="text-lg text-green-100">
            Highlighting eco-projects powered by our community. 🌍
          </p>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-green-800 mb-10 text-center"
        >
          Featured Eco-Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-green-800">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2">{project.description}</p>
                <span className="block mt-3 text-xs text-green-600 font-medium">
                  📍 {project.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Submit Your Project */}
      <section className="py-16 px-6 max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-green-800 mb-8 text-center"
        >
          Submit Your Eco-Project
        </motion.h2>

        {submitted ? (
          <div className="bg-green-100 text-green-700 p-6 rounded-lg text-center font-medium">
            ✅ Thank you for submitting your project! 🌿  
            Our team will review and showcase it soon.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg rounded-2xl p-6 space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Your Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full mt-1 p-3 border rounded-lg focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Project Title
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                className="w-full mt-1 p-3 border rounded-lg focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Project Description
              </label>
              <textarea
                rows="4"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                className="w-full mt-1 p-3 border rounded-lg focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full bg-green-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-green-700 transition"
            >
              <PlusCircle className="w-5 h-5" />
              Submit Project
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
