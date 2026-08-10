"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { siteContent } from "@/content/site-content";
import { MagneticButton } from "../magnetic-button";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <div className="scene-fallback" />,
});

export function Hero() {
  const [loading, setLoading] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="hero-section">
      <AnimatePresence>
        {loading && (
          <motion.div
            className="intro-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="loader-content">
              <span className="loader-mark">M</span>
              <div className="loader-line">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </div>
              <p>Building clarity from experience</p>
              <button type="button" onClick={() => setLoading(false)}>
                Skip intro
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="hero-grid" />

      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
        >
          <p className="eyebrow">{siteContent.hero.eyebrow}</p>

          <h1>{siteContent.hero.headline}</h1>

          <p className="hero-description">{siteContent.hero.description}</p>

          <div className="hero-actions">
            <MagneticButton href="/apply">
              Apply for a Strategy Call
            </MagneticButton>

            <Link className="text-link" href="/#method">
              Explore the Method <ArrowDown size={16} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 1 }}
          aria-label="Abstract animated representation of experience becoming organized"
          role="img"
        >
          <HeroScene />
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <span className="scroll-line" />
      </div>
    </section>
  );
}
