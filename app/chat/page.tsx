"use client";

import Image from "next/image";
import NavBar from "@/components/NavBar";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { setAllowedToSybauPage, setShowPopUp } from "@/lib/utils/localStorage";
import { addToWallOfShame } from "@/lib/actions/wallOfShame";

export default function ChatPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!name.trim() || !message.trim()) {
      setError("Please fill in both name and message fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await addToWallOfShame(name, message);
      
      if (result.success) {
        setShowPopUp();
        setAllowedToSybauPage();
        router.push("/sybau");
      } else {
        setError(result.error || "Failed to submit. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-zinc-50 dark:bg-black">
      <NavBar />
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 md:px-8 lg:px-12 py-12">
        <div className="w-full max-w-4xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12">
            {/* Pepe Image */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-md aspect-square">
                <Image
                  src="/pepe_therapist_suit.png"
                  alt="Pepe Therapist"
                  fill
                  className="object-contain rounded-lg"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                />
              </div>
            </div>

            {/* Chat Interface */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <h1 className="font-bungee text-3xl md:text-4xl lg:text-5xl text-black dark:text-zinc-50 mb-6 text-center lg:text-left">
                Let's Talk
              </h1>
              <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-8 text-center lg:text-left">
                Tell me what's on your mind. No judgment, just support.
              </p>

              {/* Chat Input Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name..."
                    className="w-full px-4 py-4 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] dark:focus:ring-[#3B82F6] focus:border-transparent transition-all duration-300 text-base md:text-lg"
                    disabled={isSubmitting}
                  />
                </div>
                <div className="relative">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here..."
                    className="w-full px-4 py-4 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] dark:focus:ring-[#3B82F6] focus:border-transparent transition-all duration-300 resize-none min-h-[120px] text-base md:text-lg"
                    rows={5}
                    disabled={isSubmitting}
                  />
                </div>

                {error && (
                  <div className="px-4 py-3 rounded-lg bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-400 text-sm md:text-base">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!message.trim() || !name.trim() || isSubmitting}
                  className="font-bungee text-lg md:text-xl px-8 py-4 rounded-full bg-[#3B82F6] text-white hover:bg-[#2563EB] hover:scale-105 hover:shadow-lg hover:shadow-[#3B82F6]/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 dark:focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none w-full"
                >
                  {isSubmitting ? "Submitting..." : "Send"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

