import VideoBackground from "./components/Hero";
import Navbar from "./components/Navbar";
import AuthCard from "./components/AuthCard";

export default function Home() {
  return (
    <>
      <VideoBackground />
      <Navbar />

      {/* Hero content — sits above the video, scrolls normally */}
      <section className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-4 gap-6">
        <h1 className="font-display text-6xl md:text-8xl font-semibold text-paper/90">
          TripTrooper
        </h1>
        <p className="font-body text-paper/80 max-w-2xl text-2xl md:text-3xl leading-snug">
          Tell us where you&apos;re going and what you can spend.
          We&apos;ll handle the rest — stays, food, sights, and the route
          in between.
        </p>
      </section>

      {/* Login/Signup — floats directly over the dimmed video, no wrapper box */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <AuthCard />
      </section>
    </>
  );
}