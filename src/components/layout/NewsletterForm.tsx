"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="flex-1 px-5 py-3 rounded-xl bg-white/15 border border-white/25 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all text-sm"
      />
      <button
        type="submit"
        disabled={submitted}
        className="px-6 py-3 rounded-xl bg-white text-primary font-semibold hover:bg-white/90 transition-all duration-200 shrink-0 flex items-center gap-2 disabled:opacity-70 text-sm"
      >
        {submitted ? (
          <>
            <Check className="h-4 w-4" />
            Subscribed
          </>
        ) : (
          <>
            Subscribe
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
