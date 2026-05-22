"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function Contact() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    console.log("Xabar yuborilmoqda...");
    
    // 2 soniyadan keyin thank-you sahifasiga o'tish
    setTimeout(() => {
      router.push("/thank-you");
      setIsLoading(false);
    }, 2000);
  };

  return (
    <section className="min-h-screen bg-[#050B14] px-4 py-16 font-sans text-white relative flex items-center justify-center">
      
      {/* Orqa fondagi yorug'lik effekti */}
      <div className="absolute left-0 top-1/4 w-96 h-96 bg-[#FDBA74] opacity-5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-3xl border border-gray-800 bg-[#0A111D] shadow-2xl shadow-orange-900/10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          {/* LEFT SIDE (Ma'lumotlar) */}
          <div className="p-8 md:p-12 lg:p-14 border-b lg:border-b-0 lg:border-r border-gray-800">
            <h2 className="text-3xl font-bold tracking-tight text-[#FDBA74] uppercase">
              Contact Us
            </h2>

            <p className="mt-4 max-w-md text-base leading-6 text-gray-400">
              Have questions? We are here to help.
            </p>

            <div className="mt-12 space-y-8">
              {/* WhatsApp */}
              <div className="flex items-start gap-5 group">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#8B5A2B]/10 border border-[#8B5A2B]/30 text-[#FDBA74] transition-colors group-hover:bg-[#FDBA74] group-hover:text-black">
                  <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current">
                    <path d="M12 2C6.486 2 2 6.262 2 11.5c0 1.876.6 3.67 1.73 5.215L2 22l5.46-1.596A10.4 10.4 0 0 0 12 21c5.514 0 10-4.262 10-9.5S17.514 2 12 2zm0 17.6a8.79 8.79 0 0 1-4.49-1.23l-.32-.19-3.24.95.98-3.06-.21-.34A7.76 7.76 0 0 1 4.2 11.5C4.2 7.47 7.7 4.2 12 4.2s7.8 3.27 7.8 7.3-3.5 7.3-7.8 7.3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">WhatsApp</h3>
                  <p className="mt-1 text-sm text-gray-400">Chat with us on WhatsApp</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-5 group">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#8B5A2B]/10 border border-[#8B5A2B]/30 text-[#FDBA74] transition-colors group-hover:bg-[#FDBA74] group-hover:text-black">
                  <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current stroke-2">
                    <path d="M4 6h16v12H4z" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Email</h3>
                  <p className="mt-1 text-sm text-gray-400">support@yourdomain.com</p>
                </div>
              </div>

              {/* Response Time */}
              <div className="flex items-start gap-5 group">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#8B5A2B]/10 border border-[#8B5A2B]/30 text-[#FDBA74] transition-colors group-hover:bg-[#FDBA74] group-hover:text-black">
                  <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current stroke-2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Response Time</h3>
                  <p className="mt-1 text-sm text-gray-400">We usually respond within a few hours.</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (Forma) */}
          <div className="p-6 md:p-10 bg-[#050B14]/50 flex flex-col justify-center">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name */}
              <div>
                <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-gray-300">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="h-12 w-full rounded-lg border border-gray-700 bg-[#0A111D] px-4 text-sm text-white outline-none transition focus:border-[#FDBA74] focus:ring-1 focus:ring-[#FDBA74] placeholder-gray-600"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="emailAddress" className="mb-2 block text-sm font-medium text-gray-300">
                  Email Address
                </label>
                <input
                  id="emailAddress"
                  name="emailAddress"
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="h-12 w-full rounded-lg border border-gray-700 bg-[#0A111D] px-4 text-sm text-white outline-none transition focus:border-[#FDBA74] focus:ring-1 focus:ring-[#FDBA74] placeholder-gray-600"
                />
              </div>

              {/* WhatsApp Number */}
              <div>
                <label htmlFor="phoneNumber" className="mb-2 block text-sm font-medium text-gray-300">
                  WhatsApp Number
                </label>
                <div className="flex h-12 overflow-hidden rounded-lg border border-gray-700 bg-[#0A111D] transition-all focus-within:border-[#FDBA74] focus-within:ring-1 focus-within:ring-[#FDBA74]">
                  
                  {/* Country Code Select */}
                  <div className="flex min-w-[100px] items-center gap-2 border-r border-gray-700 bg-[#050B14] px-3">
                    <span className="text-base">🇺🇿</span>
                    <select 
                      name="countryCode" 
                      className="w-full cursor-pointer bg-transparent text-sm text-gray-300 outline-none"
                    >
                      <option value="+998">+998</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                  </div>

                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    required
                    placeholder="Enter your number"
                    className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder-gray-600"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-300">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="How can we help?"
                  className="w-full rounded-lg border border-gray-700 bg-[#0A111D] px-4 py-3 text-sm text-white outline-none transition focus:border-[#FDBA74] focus:ring-1 focus:ring-[#FDBA74] placeholder-gray-600 resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full md:w-auto rounded-lg bg-[#FDBA74] px-10 py-3.5 text-sm font-bold text-black shadow-md transition-all hover:bg-orange-400 hover:shadow-orange-900/30 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}