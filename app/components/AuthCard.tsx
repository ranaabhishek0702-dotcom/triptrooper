"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { createUserProfile } from "../lib/firebase/firestore";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
} from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "../lib/firebase/client";

export default function AuthCard() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

  try {
      if (mode === "signup") {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (name) {
          await updateProfile(cred.user, { displayName: name });
        }
        await createUserProfile(cred.user.uid, name || "Traveler", email);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      router.push("/dashboard");
    } catch (err: any) {
      setError(getFriendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setLoading(true);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      router.push("/dashboard");
    } catch (err: any) {
      setError(getFriendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="backdrop-blur-xl bg-navy/40 border border-paper/20 rounded-2xl px-10 py-8 w-full max-w-sm flex flex-col gap-5 shadow-2xl">
      <h3 className="font-display text-3xl font-semibold text-paper text-center">
        {mode === "login" ? "Log In" : "Sign Up"}
      </h3>

      {error && (
        <p className="text-stamp text-sm text-center font-body">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {mode === "signup" && (
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-transparent border-b-2 border-paper/30 focus:border-gold outline-none py-2 text-paper placeholder:text-paper/40 font-body"
          />
        )}
        <input
          type="email"
          required
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-transparent border-b-2 border-paper/30 focus:border-gold outline-none py-2 text-paper placeholder:text-paper/40 font-body"
        />
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            required
            minLength={6}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-transparent border-b-2 border-paper/30 focus:border-gold outline-none py-2 pr-8 text-paper placeholder:text-paper/40 font-body"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-paper/50 hover:text-paper transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-paper text-ink font-display font-semibold text-lg py-3 rounded-sm hover:bg-paper/90 transition-colors disabled:opacity-50"
        >
          {loading ? "Please wait..." : mode === "login" ? "Log In" : "Create Account"}
        </button>
      </form>

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-paper/20" />
        <span className="text-paper/40 text-xs font-mono">OR</span>
        <div className="h-px flex-1 bg-paper/20" />
      </div>

      <button
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="w-full border border-paper/30 text-paper font-body py-3 rounded-sm hover:bg-paper/10 transition-colors disabled:opacity-50"
      >
        Continue with Google
      </button>

      <p className="text-center text-sm text-paper/60 font-body">
        {mode === "login" ? (
          <>
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => setMode("signup")}
              className="text-gold hover:underline"
            >
              Register
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => setMode("login")}
              className="text-gold hover:underline"
            >
              Log in
            </button>
          </>
        )}
      </p>
    </div>
  );
}

function getFriendlyError(code: string): string {
  switch (code) {
    case "auth/email-already-in-use":
      return "That email is already registered. Try logging in instead.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Incorrect email or password.";
    case "auth/popup-closed-by-user":
      return "Google sign-in was cancelled.";
    default:
      return "Something went wrong. Please try again.";
  }
}