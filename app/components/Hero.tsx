"use client";

import { useEffect, useState } from "react";

export default function VideoBackground() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Dims fully over the first 800px of scroll
      const progress = Math.min(window.scrollY / 800, 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-screen z-0 overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/triptrooper-hero.mp4" type="video/mp4" />
      </video>

      {/* Overlay that darkens as user scrolls */}
      <div
        className="absolute inset-0 bg-navy transition-opacity"
        style={{ opacity: 0.4 + scrollProgress * 0.5 }}
      />
    </div>
  );
}