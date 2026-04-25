// placeholder
import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5521966260499?text=Olá! Gostaria de solicitar um orçamento.";
const HERO_IMG = "https://media.base44.com/images/public/69ecf10a71e13d72c0197018/be8320400_generated_522ca6c3.png";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Bicicletas modernas na loja Bicycle"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-0 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-block bg-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold font-body mb-6 backdrop-blur-sm border border-primary/30"
          >
            🚴 São Gonçalo - RJ
          </motion.span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-white leading-tight mb-6">
            Sua próxima bike{" "}
            <span className="text-primary">começa aqui</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 font-body mb-10 max-w-lg leading-relaxed">
            Venda, manutenção e bicicletas personalizadas. Qualidade e confiança para o seu pedal.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full text-base px-8 py-6 font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow"
            >
              <a href="#catalogo">Ver bicicletas</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full text-base px-8 py-6 font-semibold bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm"
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                Solicitar orçamento
              </a>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#sobre"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.a>
    </section>
  );
}