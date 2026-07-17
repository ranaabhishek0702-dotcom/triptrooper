"use client";

import Image from "next/image";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase/client";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-20 flex items-center justify-between px-8 md:px-12 py-5">
      <Image
        src="/logo.png"
        alt="TripTrooper"
        width={160}
        height={48}
        className="h-10 w-auto"
        priority
      />

      {user && (
        <div className="flex items-center gap-4 font-body text-sm text-paper/80">
          <span>{user.displayName || user.email}</span>
          <button
            onClick={handleLogout}
            className="border border-paper/30 px-4 py-1.5 rounded-sm hover:bg-paper/10 transition-colors"
          >
            Log out
          </button>
        </div>
      )}
    </nav>
  );
}