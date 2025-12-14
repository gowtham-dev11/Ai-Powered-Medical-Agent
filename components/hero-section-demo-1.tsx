"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-16">
      <Navbar />

      {/* Subtle divider lines */}
      <div className="absolute inset-y-0 left-0 w-px bg-neutral-200 dark:bg-neutral-800" />
      <div className="absolute inset-y-0 right-0 w-px bg-neutral-200 dark:bg-neutral-800" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-neutral-200 dark:bg-neutral-800" />

      {/* HERO CONTENT */}
      <div className="py-16 md:py-24">
        {/* Heading */}
        <h1 className="mx-auto max-w-4xl text-center text-3xl font-extrabold tracking-tight md:text-5xl lg:text-7xl">
          {"AI-powered medical consultations made simple"
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="mr-2 inline-block text-black dark:text-white"
              >
                {word}
              </motion.span>
            ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mx-auto mt-6 max-w-2xl text-center text-lg text-neutral-600 dark:text-neutral-400"
        >
          MediVoice AI helps patients get instant medical guidance,
          symptom analysis, and specialist support — anytime, anywhere.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Link href="/dashboard">
            <button className="w-60 rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200">
              Start Consultation
            </button>
          </Link>

          <Link href="/dashboard/history">
            <button className="w-60 rounded-xl border border-neutral-300 px-6 py-3 font-medium text-black transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-900">
              View History
            </button>
          </Link>
        </motion.div>

        {/* Preview / Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-20 rounded-3xl border border-neutral-200 bg-neutral-100 p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="overflow-hidden rounded-xl border border-neutral-300 dark:border-neutral-700">
            <img
              src="/dashboard-preview.png" // replace with your real screenshot
              alt="MediVoice AI Dashboard"
              className="aspect-video w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------------- NAVBAR ---------------- */

const Navbar = () => {
  return (
    <nav className="flex w-full items-center justify-between border-b border-neutral-200 py-4 dark:border-neutral-800">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-full bg-black dark:bg-white" />
        <h1 className="text-lg font-bold">MediVoice AI</h1>
      </div>

      {/* Login */}
      <Link href="/sign-in">
        <button className="rounded-lg border border-neutral-300 px-5 py-2 text-sm font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900">
          Login
        </button>
      </Link>
    </nav>
  );
};
