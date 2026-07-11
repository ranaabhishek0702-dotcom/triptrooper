export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
      <span className="font-display text-xl font-semibold text-paper">
        TripTrooper
      </span>
      <div className="flex items-center gap-4 font-mono text-sm text-paper/70">
        <span>Log in</span>
        <span className="text-paper/30">·</span>
        <span>Sign up</span>
      </div>
    </nav>
  );
}