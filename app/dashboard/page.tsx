"use client";

import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase/client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { MapPin, Heart, User, Compass } from "lucide-react";

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (loading || !user) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-navy">
        <p className="text-paper font-body">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-navy px-6 py-24 md:px-16">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-10 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-gold mb-1">
            Dashboard
          </p>
          <h1 className="font-display text-4xl text-paper">
            Welcome back, {user.displayName || user.email?.split("@")[0]}
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="border border-paper/30 text-paper font-body px-5 py-2 rounded-sm hover:bg-paper/10 transition-colors"
        >
          Log out
        </button>
      </div>

      {/* Quick Stats */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Trips Planned", value: "0" },
          { label: "Upcoming Trip", value: "—" },
          { label: "Favorites", value: "0" },
          { label: "Countries", value: "0" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="backdrop-blur-xl bg-paper/5 border border-paper/10 rounded-xl p-5 text-center"
          >
            <p className="font-display text-3xl text-gold">{stat.value}</p>
            <p className="font-mono text-xs text-paper/50 uppercase tracking-wide mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Main grid: My Trips + Favorites + Profile */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
        {/* My Trips */}
        <div className="md:col-span-2 backdrop-blur-xl bg-paper/5 border border-paper/10 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Compass size={18} className="text-gold" />
            <h2 className="font-display text-xl text-paper">My Trips</h2>
          </div>
          <div className="flex flex-col items-center justify-center py-12 text-center gap-2">
            <MapPin size={28} className="text-paper/30" />
            <p className="text-paper/50 font-body text-sm">
              No trips planned yet.
            </p>
            <p className="text-paper/30 font-body text-xs">
              Head to the homepage to plan your first trip.
            </p>
          </div>
        </div>

        {/* Favorites + Profile stacked */}
        <div className="flex flex-col gap-6">
          <div className="backdrop-blur-xl bg-paper/5 border border-paper/10 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Heart size={18} className="text-gold" />
              <h2 className="font-display text-xl text-paper">Favorites</h2>
            </div>
            <p className="text-paper/50 font-body text-sm text-center py-6">
              Nothing saved yet.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-paper/5 border border-paper/10 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <User size={18} className="text-gold" />
              <h2 className="font-display text-xl text-paper">Profile</h2>
            </div>
            <div className="flex flex-col gap-2 font-body text-sm text-paper/70">
              <p>
                <span className="text-paper/40">Name: </span>
                {user.displayName || "Not set"}
              </p>
              <p>
                <span className="text-paper/40">Email: </span>
                {user.email}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}