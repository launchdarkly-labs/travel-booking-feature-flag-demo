"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock auth — in production, this would call an API
    alert(isSignUp ? "Account created! (mock)" : "Logged in! (mock)");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="border border-gray-200 rounded-xl shadow-sm">
          {/* Header */}
          <div className="border-b border-gray-200 p-4 text-center">
            <h1 className="font-semibold">{isSignUp ? "Sign up" : "Log in"}</h1>
          </div>

          <div className="p-6">
            <h2 className="text-xl font-semibold mb-6">Welcome to Staybnb</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <input
                  type="text"
                  placeholder="Full name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-foreground"
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-foreground"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-foreground"
              />
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors"
              >
                {isSignUp ? "Sign up" : "Log in"}
              </button>
            </form>

            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-sm text-gray-400">or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Social Buttons */}
            <div className="space-y-3">
              <button className="w-full flex items-center border border-gray-300 rounded-lg px-4 py-3 text-sm font-medium hover:bg-gray-50 transition-colors">
                <span className="text-lg mr-3">🔵</span>
                Continue with Google
              </button>
              <button className="w-full flex items-center border border-gray-300 rounded-lg px-4 py-3 text-sm font-medium hover:bg-gray-50 transition-colors">
                <span className="text-lg mr-3">⚫</span>
                Continue with Apple
              </button>
              <button className="w-full flex items-center border border-gray-300 rounded-lg px-4 py-3 text-sm font-medium hover:bg-gray-50 transition-colors">
                <span className="text-lg mr-3">🔵</span>
                Continue with Facebook
              </button>
            </div>

            {/* Toggle */}
            <p className="text-sm text-center mt-6 text-gray-500">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-primary font-semibold underline"
              >
                {isSignUp ? "Log in" : "Sign up"}
              </button>
            </p>
          </div>
        </div>

        <p className="text-center mt-4">
          <Link href="/" className="text-sm text-gray-400 hover:underline">Back to home</Link>
        </p>
      </div>
    </div>
  );
}
