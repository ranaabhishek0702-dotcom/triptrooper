"use client";

import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase/client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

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
    <main className="min-h-screen flex flex-col items-center justify-center bg-navy gap-4">
      <h1 className="font-display text-4xl text-paper">
        Welcome, {user?.displayName || user?.email}
      </h1>
      <p className="text-paper/60 font-body">
        This is your dashboard. The trip planner form will live here.
      </p>
      <button
        onClick={handleLogout}
        className="mt-4 border border-paper/30 text-paper font-body px-6 py-2 rounded-sm hover:bg-paper/10 transition-colors"
      >
        Log out
      </button>
    </main>
  );
}