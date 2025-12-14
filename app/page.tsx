"use client";
import { Button } from "@/components/ui/button";
import { UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-28 text-center">
        {/* subtle background glow */}
        <div className="pointer-events-none absolute inset-0 flex justify-center">
          <div className="h-72 w-72 rounded-full bg-black/10 blur-3xl dark:bg-white/10" />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto max-w-5xl text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl"
        >
          AI Medical Consultations
          <span className="block text-neutral-500 dark:text-neutral-400">
            Simple. Secure. Human-like.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative z-10 mx-auto mt-6 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400"
        >
          MediVoice AI helps patients get instant medical guidance, symptom insights,
          and appointment support using voice and chat — 24/7.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="relative z-10 mt-12 flex justify-center gap-4"
        >
          <Link href="/dashboard">
            <button className="rounded-xl bg-black px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200">
              Start Patient Consultation
            </button>
          </Link>

          <Link href="/about">
            <button className="rounded-xl border border-neutral-300 px-8 py-3 font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900">
              Learn More
            </button>
          </Link>
        </motion.div>
      </section>

      {/* FEATURES SECTION */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 pb-28 md:grid-cols-3">
        {["24/7 Availability", "Secure Conversations", "Instant AI Responses"].map(
          (feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-left shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              <h3 className="text-lg font-semibold">{feature}</h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                Designed to deliver reliable, fast, and patient-friendly medical AI
                assistance with clarity and trust.
              </p>
            </motion.div>
          )
        )}
      </section>
    </div>
  );
}

const Navbar = () => {
  const { user } = useUser();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-neutral-200 bg-white/80 px-6 py-4 backdrop-blur dark:border-neutral-800 dark:bg-black/80">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-full bg-black dark:bg-white" />
        <span className="text-lg font-bold">MediVoice AI</span>
      </div>

      {!user ? (
        <Link href="/sign-in">
          <button className="rounded-lg border border-neutral-300 px-5 py-2 font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900">
            Login
          </button>
        </Link>
      ) : (
        <div className="flex items-center gap-4">
          <UserButton afterSignOutUrl="/" />
          <Link href="/dashboard">
            <Button className="bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200">
              Dashboard
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
};