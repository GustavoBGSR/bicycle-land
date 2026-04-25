import React from "react";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import CatalogSection from "@/components/landing/CatalogSection";
import ServicesSection from "@/components/landing/ServicesSection";
import CustomOrderSection from "@/components/landing/CustomOrderSection";
import IntegrationsSection from "@/components/landing/IntegrationsSection";
import Footer from "@/components/landing/Footer";
import WhatsAppButton from "@/components/landing/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CatalogSection />
      <ServicesSection />
      <CustomOrderSection />
      <IntegrationsSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}