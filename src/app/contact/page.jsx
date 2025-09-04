"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("Sending...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormStatus("Thank you! We'll get back to you soon. 🌱");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setFormStatus("Something went wrong. Please try again later.");
      }
    } catch (err) {
      setFormStatus("Network error. Please try again.");
    }
  };

  return (
    <main className="bg-gradient-to-b from-green-50 via-white to-green-100 text-gray-900">
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center justify-center text-center px-6 bg-green-700 text-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl space-y-6"
        >
          <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
          <p className="text-lg text-green-100">
            We’d love to hear from you — let’s build a greener world together 🌍
          </p>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold text-green-800">Get In Touch</h2>
          <p className="text-gray-700">
            Have questions, ideas, or want to collaborate on eco-projects?  
            Reach out through our form, email, or social channels.
          </p>

          <div className="space-y-4">
            <p className="flex items-center gap-3 text-gray-700">
              <Mail className="w-5 h-5 text-green-600" /> hello@ecohaven.com
            </p>
            <p className="flex items-center gap-3 text-gray-700">
              <Phone className="w-5 h-5 text-green-600" /> +123 456 789
            </p>
            <p className="flex items-center gap-3 text-gray-700">
              <MapPin className="w-5 h-5 text-green-600" /> Green Street, Earth City
            </p>
          </div>

          <div className="flex gap-6 mt-6">
            <a href="#" className="text-green-700 hover:text-green-900">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="text-green-700 hover:text-green-900">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="#" className="text-green-700 hover:text-green-900">
              <Instagram className="w-6 h-6" />
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white shadow-lg rounded-2xl p-8 space-y-6"
        >
          <div>
            <label className="block text-sm font-semibold text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full mt-2 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full mt-2 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="4"
              className="w-full mt-2 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-green-700 text-white py-3 rounded-xl font-semibold hover:bg-green-800 transition"
          >
            Send Message
          </button>

          {formStatus && (
            <p className="text-green-700 text-sm mt-4 text-center">{formStatus}</p>
          )}
        </motion.form>
      </section>
    </main>
  );
}
