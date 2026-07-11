import TripForm from "./components/TripForm";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16 gap-10">
        <div className="text-center space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
            Your journey starts here
          </span>
          <h1 className="font-display text-6xl md:text-7xl font-semibold text-paper">
            TripTrooper
          </h1>
          <p className="font-body text-paper/60 max-w-sm mx-auto">
            Tell us where you&apos;re going and what you can spend.
            We&apos;ll handle the rest — stays, food, sights, and the route
            in between.
          </p>
        </div>

        <TripForm />
      </main>
    </>
  );
}