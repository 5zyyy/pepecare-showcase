"use client"
import Image from "next/image";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import PnlGraph from "@/components/PnlGraph";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const metrics = [
    {
      title: "Emotional Well-being",
      value: 85,
      description: "improvement in anxiety levels",
    },
    {
      title: "Trading Discipline",
      value: 70,
      description: "reduction in impulsive trades",
    },
    {
      title: "Portfolio Recovery",
      value: 60,
      description: "recovery from lowest point",
    },
    {
      title: "Sleep Quality",
      value: 80,
      description: "improvement",
    },
    {
      title: "Confidence",
      value: 75,
      description: "increase in trading confidence",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % metrics.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [metrics.length]);

  const faqs = [
    {
      question: "Is this real therapy?",
      answer: "No, this is an AI companion for emotional support. For serious mental health issues, please consult a licensed professional. We're here for emotional support, not clinical therapy.",
    },
    {
      question: "Is it really free?",
      answer: "Yes, completely free. No hidden fees, no subscriptions, no credit card required. We believe everyone deserves emotional support.",
    },
    {
      question: "Is my data private?",
      answer: "Yes, all conversations are anonymous and private. We don't store personal information or link conversations to identities. Your privacy is our priority.",
    },
    {
      question: "Can you help me make money?",
      answer: "We're here for emotional support, not financial advice. We help you process feelings, not trades. We don't give trading advice or recommendations.",
    },
    {
      question: "What if I'm not into crypto?",
      answer: "That's cool too! We're here for anyone who needs to talk, whether it's about crypto, stocks, or life in general.",
    },
    {
      question: "How does the AI understand crypto culture?",
      answer: "Our AI is trained on crypto communities, memes, and culture. It understands terms like HODL, FOMO, rug pulls, diamond hands, and the emotional rollercoaster of trading.",
    },
    {
      question: "Can I use this if I'm doing well?",
      answer: "Absolutely! Whether you're up, down, or sideways, we're here to support you. Mental health matters regardless of your portfolio performance.",
    },
    {
      question: "Is this a replacement for real therapy?",
      answer: "No. This is emotional support, not professional mental health care. If you're experiencing severe depression, anxiety, or suicidal thoughts, please seek professional help immediately.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="w-full bg-zinc-50 dark:bg-black">
      <NavBar />
      {/* Hero Section */}
      <div className="flex h-screen w-full items-center justify-center px-4 md:px-8 lg:px-12">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 h-full">
            {/* Left side - Hero text */}
            <div className="w-full md:w-1/2 text-center md:text-left space-y-6 md:space-y-8 flex flex-col justify-center">
              {/* Headline with Bungee font */}
              <h1 className="font-bungee text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-black dark:text-zinc-50">
                Your Portfolio Crashed.
                <br />
                We're Here to Listen.
              </h1>
              
              {/* Body text with Comic Neue (default) */}
              <p className="text-lg md:text-xl lg:text-2xl text-zinc-600 dark:text-zinc-400">
                The AI therapist that understands when you YOLO'd your rent money into a meme coin 
                and now you're down 90%. No judgment, just support.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 items-center md:items-start">
                <Link 
                  href="/chat"
                  className="font-bungee text-lg md:text-xl px-8 py-4 rounded-full bg-[#3B82F6] text-white hover:bg-[#2563EB] hover:scale-105 hover:shadow-lg hover:shadow-[#3B82F6]/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 dark:focus:ring-offset-black"
                >
                  Try Now
                </Link>
              </div>
            </div>
            
            {/* Right side - Pepe image - Hidden on mobile, shown on md+ where it displays horizontally */}
            <div className="hidden md:flex w-full md:w-1/2 items-center justify-center h-full">
              <div className="relative w-full max-w-md md:max-w-lg lg:max-w-xl">
        <Image
                  src="/pepe_suicide.png"
                  alt="Pepe meme"
                  width={600}
                  height={600}
                  className="w-full h-auto rounded-lg"
          priority
        />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <section className="w-full py-12 md:py-16 lg:py-24 px-4 md:px-8 lg:px-12 bg-white dark:bg-zinc-900">
        <div className="w-full max-w-7xl mx-auto">
          {/* Section Title */}
          <h2 className="font-bungee text-3xl md:text-4xl lg:text-5xl text-center text-black dark:text-zinc-50 mb-12 md:mb-16">
            How It Works
          </h2>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {/* Step 1 */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#3B82F6] dark:hover:border-[#3B82F6] transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#3B82F6] text-white font-bungee text-xl">
                  1
                </div>
                <h3 className="font-bungee text-xl md:text-2xl text-black dark:text-zinc-50">
                  Let It Out
                </h3>
              </div>
              <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                Type your feelings, your losses, your regrets. No filters, no judgment zone.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#00FF88] dark:hover:border-[#00FF88] transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00FF88] text-black font-bungee text-xl">
                  2
                </div>
                <h3 className="font-bungee text-xl md:text-2xl text-black dark:text-zinc-50">
                  We Listen
                </h3>
              </div>
              <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                Our AI therapist understands crypto culture. We speak your language (literally).
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#8B5CF6] dark:hover:border-[#8B5CF6] transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#8B5CF6] text-white font-bungee text-xl">
                  3
                </div>
                <h3 className="font-bungee text-xl md:text-2xl text-black dark:text-zinc-50">
                  Get Support
                </h3>
              </div>
              <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                Empathetic responses tailored to your situation. Practical advice or just someone who gets it.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#3B82F6] dark:hover:border-[#3B82F6] transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#3B82F6] text-white font-bungee text-xl">
                  4
                </div>
                <h3 className="font-bungee text-xl md:text-2xl text-black dark:text-zinc-50">
                  Feel Better
                </h3>
              </div>
              <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                Process your feelings in a safe space. Learn, reflect, or just vent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-16 lg:py-24 px-4 md:px-8 lg:px-12 bg-zinc-50 dark:bg-black">
        <div className="w-full max-w-7xl mx-auto">
          {/* Section Title */}
          <h2 className="font-bungee text-3xl md:text-4xl lg:text-5xl text-center text-black dark:text-zinc-50 mb-12 md:mb-16">
            Why Talk to Us?
          </h2>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Feature 1: No Cap Therapy */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#3B82F6] dark:hover:border-[#3B82F6] hover:shadow-lg hover:shadow-[#3B82F6]/20 transition-all duration-300">
              <div className="mb-4">
                <Image
                  src="/why-talk-to-us/cap.png"
                  alt="No Cap Therapy"
                  width={64}
                  height={64}
                  className="w-16 h-16"
                />
              </div>
              <h3 className="font-bungee text-xl md:text-2xl text-[#3B82F6] mb-3">
                No Cap Therapy
              </h3>
              <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                Real talk, no BS, no lectures
              </p>
            </div>

            {/* Feature 2: 24/7 Support */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#00FF88] dark:hover:border-[#00FF88] hover:shadow-lg hover:shadow-[#00FF88]/20 transition-all duration-300">
              <div className="mb-4">
                <Image
                  src="/why-talk-to-us/wings.png"
                  alt="24/7 Support"
                  width={64}
                  height={64}
                  className="w-16 h-16"
                />
              </div>
              <h3 className="font-bungee text-xl md:text-2xl text-[#00FF88] mb-3">
                24/7 Support
              </h3>
              <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                Bad trades happen at 3 AM, we're here
              </p>
            </div>

            {/* Feature 3: Crypto-Fluent AI */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#8B5CF6] dark:hover:border-[#8B5CF6] hover:shadow-lg hover:shadow-[#8B5CF6]/20 transition-all duration-300">
              <div className="mb-4">
                <Image
                  src="/why-talk-to-us/robot.png"
                  alt="Crypto-Fluent AI"
                  width={64}
                  height={64}
                  className="w-16 h-16"
                />
              </div>
              <h3 className="font-bungee text-xl md:text-2xl text-[#8B5CF6] mb-3">
                Crypto-Fluent AI
              </h3>
              <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                We know what HODL, FOMO, and rug pulls mean
              </p>
            </div>

            {/* Feature 4: Anonymous & Safe */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#3B82F6] dark:hover:border-[#3B82F6] hover:shadow-lg hover:shadow-[#3B82F6]/20 transition-all duration-300">
              <div className="mb-4">
                <Image
                  src="/why-talk-to-us/annonymous.png"
                  alt="Anonymous & Safe"
                  width={64}
                  height={64}
                  className="w-16 h-16"
                />
              </div>
              <h3 className="font-bungee text-xl md:text-2xl text-[#3B82F6] mb-3">
                Anonymous & Safe
              </h3>
              <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                Your secrets stay here, no one needs to know
              </p>
            </div>

            {/* Feature 5: No Judgment Zone */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#00FF88] dark:hover:border-[#00FF88] hover:shadow-lg hover:shadow-[#00FF88]/20 transition-all duration-300">
              <div className="mb-4">
                <Image
                  src="/why-talk-to-us/judge.png"
                  alt="No Judgment Zone"
                  width={64}
                  height={64}
                  className="w-16 h-16"
                />
              </div>
              <h3 className="font-bungee text-xl md:text-2xl text-[#00FF88] mb-3">
                No Judgment Zone
              </h3>
              <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                We've all made bad trades, it's okay
              </p>
            </div>

            {/* Feature 6: Free Forever */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#8B5CF6] dark:hover:border-[#8B5CF6] hover:shadow-lg hover:shadow-[#8B5CF6]/20 transition-all duration-300">
              <div className="mb-4">
                <Image
                  src="/why-talk-to-us/plus.png"
                  alt="Free Forever"
                  width={64}
                  height={64}
                  className="w-16 h-16"
                />
              </div>
              <h3 className="font-bungee text-xl md:text-2xl text-[#8B5CF6] mb-3">
                Free Forever
              </h3>
              <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                No subscription, no credit card, just support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Example Scenarios Section */}
      <section className="w-full py-12 md:py-16 lg:py-24 px-4 md:px-8 lg:px-12 bg-white dark:bg-zinc-900">
        <div className="w-full max-w-7xl mx-auto">
          {/* Section Title */}
          <h2 className="font-bungee text-3xl md:text-4xl lg:text-5xl text-center text-black dark:text-zinc-50 mb-12 md:mb-16">
            We've Heard It All
          </h2>

          {/* Scenarios Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
            {/* Scenario 1: FOMO'd at the top */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 border border-zinc-200 dark:border-zinc-700 hover:border-[#3B82F6] dark:hover:border-[#3B82F6] hover:shadow-lg transition-all duration-300">
              <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-700">
                <Image
                  src="/scenarios/pepe-fomo.png"
                  alt="FOMO Pepe meme"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <p className="font-marker text-lg md:text-xl text-center text-black dark:text-zinc-50">
                "I FOMO'd at the top and now I'm down 95%"
              </p>
            </div>

            {/* Scenario 2: Rent money into meme coin */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 border border-zinc-200 dark:border-zinc-700 hover:border-[#00FF88] dark:hover:border-[#00FF88] hover:shadow-lg transition-all duration-300">
              <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-700">
                <Image
                  src="/scenarios/pepe-rent.png"
                  alt="Rent money Pepe meme"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <p className="font-marker text-lg md:text-xl text-center text-black dark:text-zinc-50">
                "I put my rent money into a meme coin"
              </p>
            </div>

            {/* Scenario 3: Diamond hands to paper hands */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 border border-zinc-200 dark:border-zinc-700 hover:border-[#8B5CF6] dark:hover:border-[#8B5CF6] hover:shadow-lg transition-all duration-300">
              <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-700">
                <Image
                  src="/scenarios/pepe-diamond-hands.png"
                  alt="Diamond hands Pepe meme"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <p className="font-marker text-lg md:text-xl text-center text-black dark:text-zinc-50">
                "My diamond hands turned to paper hands"
              </p>
            </div>

            {/* Scenario 4: Got rugged */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 border border-zinc-200 dark:border-zinc-700 hover:border-[#3B82F6] dark:hover:border-[#3B82F6] hover:shadow-lg transition-all duration-300">
              <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-700">
                <Image
                  src="/scenarios/pepe-rugged.png"
                  alt="Rug pull Pepe meme"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <p className="font-marker text-lg md:text-xl text-center text-black dark:text-zinc-50">
                "I got rugged and lost everything"
              </p>
            </div>

            {/* Scenario 5: Can't stop checking charts */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 border border-zinc-200 dark:border-zinc-700 hover:border-[#00FF88] dark:hover:border-[#00FF88] hover:shadow-lg transition-all duration-300">
              <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-700">
                <Image
                  src="/scenarios/pepe-look-charts.png"
                  alt="Chart checking Pepe meme"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <p className="font-marker text-lg md:text-xl text-center text-black dark:text-zinc-50">
                "I can't stop checking the charts"
              </p>
            </div>

            {/* Scenario 6: Friends making money */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 border border-zinc-200 dark:border-zinc-700 hover:border-[#8B5CF6] dark:hover:border-[#8B5CF6] hover:shadow-lg transition-all duration-300">
              <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-700">
                <Image
                  src="/scenarios/pepe-no-money.png"
                  alt="Friends making money Pepe meme"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <p className="font-marker text-lg md:text-xl text-center text-black dark:text-zinc-50">
                "My friends are making money and I'm not"
              </p>
            </div>
          </div>

          {/* Closing Message */}
          <div className="text-center">
            <p className="text-xl md:text-2xl lg:text-3xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
              Whatever your situation, we're here to listen. No story is too wild, no loss is too big or too small.
          </p>
          </div>
        </div>
      </section>

      {/* Portfolio Improvement Section */}
      <section className="w-full py-12 md:py-16 lg:py-24 px-4 md:px-8 lg:px-12 bg-zinc-50 dark:bg-black">
        <div className="w-full max-w-7xl mx-auto">
          {/* Section Title */}
          <h2 className="font-bungee text-3xl md:text-4xl lg:text-5xl text-center text-black dark:text-zinc-50 mb-12 md:mb-16">
            See the Difference
          </h2>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* LEFT SIDE: PnL Graph Visual */}
            <PnlGraph />

            {/* RIGHT SIDE: Metrics Summary Slider */}
            <div className="w-full">
              <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 min-h-[300px] md:min-h-[400px] flex flex-col justify-center">
                {/* Slider Content */}
                <div className="relative overflow-hidden">
                  <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {metrics.map((metric, index) => (
                      <div
                        key={index}
                        className="w-full flex-shrink-0 px-4 text-center"
                      >
                        <h3 className="font-bungee text-2xl md:text-3xl text-black dark:text-zinc-50 mb-4">
                          {metric.title}
                        </h3>
                        
                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-4 md:h-6 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#3B82F6] to-[#00FF88] rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2"
                              style={{ width: `${metric.value}%` }}
                            >
                              <span className="text-xs md:text-sm font-bungee text-white">
                                {metric.value}%
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                          {metric.value}% {metric.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Navigation Dots */}
                <div className="flex justify-center gap-2 mt-8">
                  {metrics.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        currentSlide === index
                          ? "bg-[#3B82F6] w-8"
                          : "bg-zinc-300 dark:bg-zinc-700"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-zinc-500 dark:text-zinc-500 max-w-3xl mx-auto">
              Results vary. We focus on emotional support and mental health, not financial gains. Past performance doesn't guarantee future results.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-12 md:py-16 lg:py-24 px-4 md:px-8 lg:px-12 bg-white dark:bg-zinc-900">
        <div className="w-full max-w-7xl mx-auto">
          {/* Section Title */}
          <h2 className="font-bungee text-3xl md:text-4xl lg:text-5xl text-center text-black dark:text-zinc-50 mb-12 md:mb-16">
            What People Are Saying
          </h2>

          {/* Testimonials Grid - Horizontal boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Testimonial 1 */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#3B82F6] dark:hover:border-[#3B82F6] hover:shadow-lg transition-all duration-300">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Image
                    key={i}
                    src="/star.png"
                    alt="Star"
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                ))}
              </div>
              {/* Testimonial Text */}
              <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 mb-4 italic">
                "Free therapy that gets crypto? Sign me up. This is exactly what the community needed."
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-500">- Anonymous</p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#00FF88] dark:hover:border-[#00FF88] hover:shadow-lg transition-all duration-300">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Image
                    key={i}
                    src="/star.png"
                    alt="Star"
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                ))}
              </div>
              {/* Testimonial Text */}
              <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 mb-4 italic">
                "I thought I was alone. This helped me realize everyone goes through this. The AI actually understands crypto culture."
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-500">- Anonymous</p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-6 md:p-8 border border-zinc-200 dark:border-zinc-700 hover:border-[#8B5CF6] dark:hover:border-[#8B5CF6] hover:shadow-lg transition-all duration-300">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
            <Image
                    key={i}
                    src="/star.png"
                    alt="Star"
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                ))}
              </div>
              {/* Testimonial Text */}
              <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 mb-4 italic">
                "The AI therapist actually speaks my language. It knows what HODL means, understands FOMO, and doesn't lecture me. Just listens."
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-500">- Anonymous</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-12 md:py-16 lg:py-24 px-4 md:px-8 lg:px-12 bg-zinc-50 dark:bg-black">
        <div className="w-full max-w-4xl mx-auto">
          {/* Section Title */}
          <h2 className="font-bungee text-3xl md:text-4xl lg:text-5xl text-center text-black dark:text-zinc-50 mb-12 md:mb-16">
            Questions? We Got Answers
          </h2>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden transition-all duration-300 hover:border-[#3B82F6] dark:hover:border-[#3B82F6]"
              >
                {/* Question Button */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 md:px-8 md:py-6 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 dark:focus:ring-offset-black rounded-lg"
                >
                  <h3 className="font-bungee text-lg md:text-xl text-black dark:text-zinc-50 flex-1">
                    {faq.question}
                  </h3>
                  {/* Expand/Collapse Icon */}
                  <svg
                    className={`w-5 h-5 text-[#3B82F6] transition-transform duration-300 flex-shrink-0 ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-4 md:px-8 md:pb-6 pt-0">
                    <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
