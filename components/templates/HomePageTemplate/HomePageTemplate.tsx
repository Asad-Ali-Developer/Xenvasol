"use client";

import { Footer, Navbar } from "@/components/atoms";
import {
  AboutSection,
  HeroSection,
  PortfolioSection,
  ProcessesSection,
  ServicesSection,
  TechnologiesSection,
  TestimonialSection,
} from "@/components/molecules";
import dynamic from "next/dynamic";
import { useRef } from "react";

// ✅ Dynamically import ContactSection to prevent hydration mismatch
const ContactSection = dynamic(
  () => import("@/components/molecules/ContactSection/ContactSection"),
  { ssr: false }
);

const HomePageTemplate = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-white text-gray-900 overflow-x-hidden"
    >
      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* About Section */}
      <AboutSection />

      {/* Processes Section */}
      <ProcessesSection />

      {/* Technologies Section */}
      <TechnologiesSection />

      {/* Team Section */}
      {/* <TeamSection /> */}

      {/* Testimonials Section */}
      <TestimonialSection />

      {/* ✅ Contact Section now hydration-safe */}
      <ContactSection />
    </div>
  );
};

export default HomePageTemplate;
