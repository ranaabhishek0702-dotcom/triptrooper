"use client";

import { useState } from "react";

export default function AuthCard() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <div className="backdrop-blur-xl bg-navy/40 border border-paper/20 rounded-2xl px-10 py-8 w-full max-w-sm flex flex-col gap-5 shadow-2xl">
      <h3 className="font-display text-3xl font-semibold text-paper text-center">
        {mode === "login" ? "Log In" : "Sign Up"}
      </h3>

      <div className="flex flex-col gap-4">
        {mode === "signup" && (
          <input
            type="text"
            placeholder="Your name"
            className="bg-transparent border-b-2 border-paper/30 focus:border-gold outline-none py-2 text-paper placeholder:text-paper/40 font-body"
          />
        )}
        <input
          type="email"
          placeholder="Enter your email"
          className="bg-transparent border-b-2 border-paper/30 focus:border-gold outline-none py-2 text-paper placeholder:text-paper/40 font-body"
        />
        <input
          type="password"
          placeholder="Enter your password"
          className="bg-transparent border-b-2 border-paper/30 focus:border-gold outline-none py-2 text-paper placeholder:text-paper/40 font-body"
        />
      </div>

      {mode === "login" && (
        <div className="flex items-center justify-between text-sm text-paper/60 font-body">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-gold" />
            Remember me
          </label>
          <span className="hover:text-gold cursor-pointer transition-colors">
            Forgot password?
          </span>
        </div>
      )}

      <button className="w-full bg-paper text-ink font-display font-semibold text-lg py-3 rounded-sm hover:bg-paper/90 transition-colors">
        {mode === "login" ? "Log In" : "Create Account"}
      </button>

      <p className="text-center text-sm text-paper/60 font-body">
        {mode === "login" ? (
          <>
            Don&apos;t have an account?{" "}
            <button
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