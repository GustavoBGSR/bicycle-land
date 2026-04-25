// placeholder
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5521966260499?text=Olá! Gostaria de solicitar uma bike personalizada.";

export default function CustomOrderSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center bg-card rounded-3xl p-10 md:p-16 border border-border shadow-xl"
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">
            Monte sua bike{" "}
            <span className="text-primary">dos sonhos</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Quer uma bicicleta feita sob medida para você? Escolha as peças, cores e 
            acessórios. Nós montamos a bike perfeita para o seu estilo.
          </p>
          <Button
            asChild
            size="lg"
            className="rounded-full text-base px-10 py-6 font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all gap-2"
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5" />
              Solicitar bike personalizada
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}