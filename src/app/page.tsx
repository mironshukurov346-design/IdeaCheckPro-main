"use client";

import { Hero } from "@/section/main/hero"
import { WhyChooseUs } from "@/section/main/whyChooseUs"
import { FailureReasons } from "@/section/main/FailureReasons"
import { Features } from "@/section/main/Features"
import { HowItWorks } from "@/section/main/HowItWorks"
import { Pricing } from "@/section/main/pricing"
import Contact from "@/components/contact/Contact"

export default function Home() {
  return (
    <div >
      <Hero />
      <WhyChooseUs />
      <FailureReasons />
      <Features />
      <Pricing/>
      <HowItWorks />
      <Contact />
    </div>
  );
}