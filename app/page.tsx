import VideoBackground from "./components/Hero";
import Navbar from "./components/Navbar";
import AuthCard from "./components/AuthCard";
import { ChevronDown } from "lucide-react";

export default function Home() {
  return (
    <>
      <VideoBackground />
      <Navbar />

      {/* Hero content — sits above the video, scrolls normally */}
      <section className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-4 gap-6">
        <h1
          className="font-display text-6xl md:text-8xl font-semibold text-paper/90 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          TripTrooper
        </h1>
        <p
          className="font-body text-paper/80 max-w-2xl text-2xl md:text-3xl leading-snug animate-fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          Tell us where you&apos;re going and what you can spend.
          We&apos;ll handle the rest — stays, food, sights, and the route
          in between.
        </p>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 flex flex-col items-center gap-2 text-paper/50 animate-bounce-slow">
          <span className="font-mono text-xs uppercase tracking-widest">
            Scroll
          </span>
          <ChevronDown size={20} />
        </div>
      </section>

      {/* Login/Signup — floats directly over the dimmed video, no wrapper box */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <AuthCard />
      </section>
    </>
  );
}