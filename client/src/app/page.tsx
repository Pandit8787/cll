'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Zap, Shield, TrendingUp } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-44 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-50 via-white to-pink-50 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 font-medium text-sm"
          >
            🚀 Exclusive Deals for Startups
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-8"
          >
            Scale Faster with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Premium SaaS Benefits
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl mx-auto text-xl text-gray-500 mb-10"
          >
            Save thousands on the best tools. Get exclusive access to credits, discounts, and extended trials for AWS, Notion, HubSpot, and more.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-full text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:scale-105"
            >
              Get Started for Free <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/deals"
              className="inline-flex items-center justify-center px-8 py-4 border border-gray-200 text-lg font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all"
            >
              Browse All Deals
            </Link>
          </motion.div>
        </div>

        {/* Abstract Background Shapes */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute top-1/4 left-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -z-10"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute bottom-1/4 right-10 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -z-10"
        />
      </section>

      {/* Value Props Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            <motion.div variants={fadeIn} className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
              <div className="w-14 h-14 mx-auto bg-indigo-100 rounded-xl flex items-center justify-center mb-6 text-indigo-600">
                <Zap className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Instant Savings</h3>
              <p className="text-gray-500">Access over $100,000 in savings instantly. No hidden fees or complex application processes.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
              <div className="w-14 h-14 mx-auto bg-purple-100 rounded-xl flex items-center justify-center mb-6 text-purple-600">
                <Shield className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Verified Partners</h3>
              <p className="text-gray-500">We partner directly with top SaaS companies to bring you official and secure deals.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
              <div className="w-14 h-14 mx-auto bg-pink-100 rounded-xl flex items-center justify-center mb-6 text-pink-600">
                <TrendingUp className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Grow Faster</h3>
              <p className="text-gray-500">Reinvest your savings into product development and marketing to accelerate your growth.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Partners Marquee (Simulated) */}
      <section className="py-16 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Trusted by top startups and partners</p>
        </div>
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-marquee whitespace-nowrap flex items-center space-x-16">
            <span className="text-2xl font-bold text-gray-300">AWS</span>
            <span className="text-2xl font-bold text-gray-300">HubSpot</span>
            <span className="text-2xl font-bold text-gray-300">Notion</span>
            <span className="text-2xl font-bold text-gray-300">Stripe</span>
            <span className="text-2xl font-bold text-gray-300">Vercel</span>
            <span className="text-2xl font-bold text-gray-300">Linear</span>
            <span className="text-2xl font-bold text-gray-300">Intercom</span>
            <span className="text-2xl font-bold text-gray-300">Figma</span>
             {/* Duplicate for infinite scroll effect */}
            <span className="text-2xl font-bold text-gray-300">AWS</span>
            <span className="text-2xl font-bold text-gray-300">HubSpot</span>
            <span className="text-2xl font-bold text-gray-300">Notion</span>
            <span className="text-2xl font-bold text-gray-300">Stripe</span>
            <span className="text-2xl font-bold text-gray-300">Vercel</span>
            <span className="text-2xl font-bold text-gray-300">Linear</span>
            <span className="text-2xl font-bold text-gray-300">Intercom</span>
            <span className="text-2xl font-bold text-gray-300">Figma</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-indigo-900 text-white relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
         <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
           <h2 className="text-4xl font-bold mb-6">Ready to supercharge your startup?</h2>
           <p className="text-indigo-200 text-xl mb-10">Join thousands of founders saving money today.</p>
           <Link
              href="/register"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-full text-indigo-900 bg-white hover:bg-indigo-50 transition-all"
            >
              Start Saving Now
            </Link>
         </div>
      </section>
    </div>
  );
}
