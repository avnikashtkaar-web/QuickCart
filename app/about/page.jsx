"use client";
import React from "react";
import { motion } from "framer-motion";
import { Leaf, Users, Target, Award } from "lucide-react";
import Image from "next/image";

const About = () => {
  return (
    <div className="bg-gradient-to-b from-green-50 via-white to-green-100 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 text-center">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-green-800"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          About Us
        </motion.h1>
        <motion.p
          className="mt-6 max-w-2xl mx-auto text-lg text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          At <span className="font-bold text-green-700">KashtkaarAgroBioCare</span>, 
          we are committed to empowering farmers with sustainable, eco-friendly solutions 
          that boost productivity and protect the environment.
        </motion.p>
      </section>

      {/* Mission & Vision */}
      <section className="px-6 md:px-20 lg:px-32 py-16 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <Image
            src="/images/farmers.jpg" // replace with your image
            alt="Farmers"
            width={600}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </motion.div>
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold text-green-800">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            Our mission is to provide high-quality fertilizers and bio-products 
            that ensure healthier crops, higher yields, and sustainable farming practices.
          </p>

          <h2 className="text-3xl font-bold text-green-800">Our Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            To become a trusted partner for every farmer by revolutionizing agriculture 
            with innovation, care, and responsibility.
          </p>
        </motion.div>
      </section>

      {/* Core Values */}
      <section className="px-6 md:px-20 lg:px-32 py-16 bg-green-800 text-white rounded-t-3xl">
        <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-green-700 rounded-xl p-8 shadow-lg flex flex-col items-center text-center space-y-4"
          >
            <Leaf className="w-10 h-10 text-lime-400" />
            <h3 className="font-semibold text-xl">Sustainability</h3>
            <p className="text-sm">
              We promote eco-friendly solutions that protect soil and environment.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-green-700 rounded-xl p-8 shadow-lg flex flex-col items-center text-center space-y-4"
          >
            <Users className="w-10 h-10 text-lime-400" />
            <h3 className="font-semibold text-xl">Community</h3>
            <p className="text-sm">
              We empower farming communities with knowledge and resources.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-green-700 rounded-xl p-8 shadow-lg flex flex-col items-center text-center space-y-4"
          >
            <Award className="w-10 h-10 text-lime-400" />
            <h3 className="font-semibold text-xl">Excellence</h3>
            <p className="text-sm">
              We strive for innovation and excellence in every product we deliver.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center py-16 px-6">
        <motion.h2
          className="text-3xl font-bold text-green-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          Join Us on Our Journey
        </motion.h2>
        <p className="mt-4 text-gray-700 max-w-xl mx-auto">
          Together, let’s create a greener, healthier, and more sustainable future for farming.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-8 px-8 py-3 bg-green-700 text-white rounded-full shadow hover:bg-green-800 transition"
        >
          Learn More
        </motion.button>
      </section>
    </div>
  );
};

export default About;
