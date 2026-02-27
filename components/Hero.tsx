"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const reviews = [
  { text: "Exceptional work! Our home looks amazing.", author: "Sarah J.", stars: 5 },
  { text: "Professional, on time, and great results.", author: "Michael C.", stars: 5 },
  { text: "Best painters in Raleigh! Highly recommend.", author: "Emily R.", stars: 5 },
  { text: "Transformed our space. Will use again!", author: "Jennifer L.", stars: 5 },
];

export default function Hero() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "phone") {
      setFormData({ ...formData, [name]: formatPhoneNumber(value) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Hero form submitted:", formData);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", phone: "" });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 via-white to-blue-50 lg:min-h-screen">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent" />
        <div className="absolute left-0 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" />
      </div>

      <div className="relative z-10 py-28 sm:py-40 lg:min-h-screen lg:py-48 lg:pb-0 lg:flex lg:items-center">
        {/* Portrait - desktop only: absolute at hero bottom */}
        <motion.div
          initial={{ opacity: 0, x: -40, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="hidden lg:block absolute bottom-0 left-0 z-0 w-[min(400px,35vw)] aspect-[3/4] pointer-events-none"
        >
          <div className="relative w-full h-full">
            <Image
              src="/portrait/vince_portrait.png"
              alt="Vince - GOHpainting"
              fill
              className="object-contain object-left-bottom drop-shadow-2xl"
              sizes="400px"
              priority
            />
          </div>
        </motion.div>

        <div className="mx-auto max-w-[1600px] px-6 lg:px-8 w-full">
          {/* Mobile: copy, form stacked. Tablet: portrait | copy | form. Desktop: copy | form centered, portrait at hero bottom */}
          <div className="relative grid grid-cols-1 md:grid-cols-3 lg:grid-cols-2 gap-8 lg:gap-12 items-center lg:pl-[min(420px,38vw)]">
            {/* Portrait - tablet only (col 1) */}
            <motion.div
              initial={{ opacity: 0, x: -40, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="hidden md:block lg:hidden w-full max-w-[400px] aspect-[3/4] pl-8"
            >
              <div className="relative w-full h-full">
                <Image
                  src="/portrait/vince_portrait.png"
                  alt="Vince - GOHpainting"
                  fill
                  className="object-contain object-left-bottom drop-shadow-2xl"
                  sizes="(max-width: 1024px) 33vw, 400px"
                  priority
                />
              </div>
            </motion.div>

            {/* Copy - col 2 on tablet, col 1 on desktop */}
            <div className="text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium ring-1 ring-inset ring-blue-600/20 bg-white/50 backdrop-blur-sm mb-4"
              >
                <span className="font-mono">🎨</span>
                <span className="ml-2 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                  Family-Owned & Operated
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl"
              >
                <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 bg-clip-text text-transparent">
                  Transform Your Space
                </span>
                <br />
                <span className="text-gray-900">with Expert Painting</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-6 text-lg leading-8 text-gray-600"
              >
                Experience the difference of professional painting services in Raleigh, NC. We combine quality craftsmanship with exceptional customer service to bring your vision to life.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-10 flex justify-center md:justify-start"
              >
                <Link
                  href="/services"
                  className="group relative inline-flex items-center justify-center px-6 py-3 font-medium tracking-wide text-gray-900 rounded-lg ring-1 ring-gray-200 hover:ring-blue-200 transition-all duration-300"
                >
                  <span className="relative">
                    Learn more <span className="ml-1 group-hover:translate-x-1 transition-transform duration-300 inline-block">→</span>
                  </span>
                </Link>
              </motion.div>
            </div>

            {/* Form - col 3 on tablet, col 2 on desktop */}
            <div className="w-full max-w-md mx-auto md:mx-0 flex flex-col gap-4">
              {/* Auto-scrolling reviews */}
              <div className="overflow-hidden rounded-xl bg-white/80 backdrop-blur-sm py-4 px-5 ring-1 ring-blue-200/60 shadow-md">
                <div className="relative min-h-[72px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={reviewIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4 }}
                      className="text-center"
                    >
                      <div className="flex justify-center gap-0.5 mb-2">
                        {[...Array(reviews[reviewIndex].stars)].map((_, i) => (
                          <span key={i} className="text-amber-400 text-lg">★</span>
                        ))}
                      </div>
                      <p className="text-base sm:text-lg font-medium text-gray-800">
                        &ldquo;{reviews[reviewIndex].text}&rdquo;
                      </p>
                      <p className="mt-1 text-sm text-gray-500">— {reviews[reviewIndex].author}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="flex justify-center gap-1.5 mt-3">
                  {reviews.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setReviewIndex(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === reviewIndex ? "w-6 bg-blue-600" : "w-1.5 bg-gray-300 hover:bg-gray-400"
                      }`}
                      aria-label={`Go to review ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                onSubmit={handleSubmit}
                className="relative"
              >
                <div className="relative rounded-2xl p-[2px] bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 shadow-[0_8px_30px_rgba(37,99,235,0.35)]">
                  <div className="rounded-[14px] bg-white p-5 sm:p-6 shadow-xl">
                    <p className="text-base font-semibold text-gray-900 mb-4">Get a free quote</p>
                    <div className="space-y-3">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Name"
                        className="block w-full rounded-lg border-0 py-3 px-4 text-gray-900 text-sm shadow-sm ring-2 ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 transition-all"
                      />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="Email"
                        className="block w-full rounded-lg border-0 py-3 px-4 text-gray-900 text-sm shadow-sm ring-2 ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 transition-all"
                      />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        maxLength={14}
                        placeholder="Phone"
                        className="block w-full rounded-lg border-0 py-3 px-4 text-gray-900 text-sm shadow-sm ring-2 ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 transition-all"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-4 w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:from-blue-500 hover:to-blue-400 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300"
                    >
                      {isSubmitted ? "Thank you!" : "Get a Free Quote"}
                    </button>
                    {isSubmitted && (
                      <p className="mt-2 text-sm text-green-600 font-medium">We&apos;ll be in touch soon.</p>
                    )}
                  </div>
                </div>
              </motion.form>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
        <div
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
    </div>
  );
}
