// placeholder
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const bikes = [
  {
    name: "Bicicletas Infantis",
    description: "Bikes infantis reformadas e novas, perfeitas para os pequenos começarem a pedalar com segurança e diversão.",
    image: "https://media.base44.com/images/public/user_68a9c470b957504da2a4dfe4/7242265b0_image.png",
    whatsapp: "https://wa.me/5521966260499?text=Olá! Gostaria de saber mais sobre as bicicletas infantis.",
  },
  {
    name: "Bicicletas Montadinhas",
    description: "Bikes montadas sob medida com peças selecionadas para garantir performance e durabilidade no seu dia a dia.",
    image: "https://media.base44.com/images/public/user_68a9c470b957504da2a4dfe4/337fb2f40_image.png",
    whatsapp: "https://wa.me/5521966260499?text=Olá! Gostaria de saber mais sobre as bicicletas montadinhas.",
  },
  {
    name: "Bicicletas Praianas",
    description: "Modelos masculinos e femininos para passeios confortáveis na praia ou na cidade. Estilo e conforto garantidos.",
    image: "https://media.base44.com/images/public/user_68a9c470b957504da2a4dfe4/71d04a82c_image.png",
    whatsapp: "https://wa.me/5521966260499?text=Olá! Gostaria de saber mais sobre as bicicletas praianas.",
  },
  {
    name: "Bicicletas Aro 29 e 26",
    description: "Bikes em alumínio aro 29 e aro 26, ideais para trilhas e uso urbano. Leveza e resistência no mesmo pedal.",
    image: "https://media.base44.com/images/public/user_68a9c470b957504da2a4dfe4/ea773cfba_image.png",
    whatsapp: "https://wa.me/5521966260499?text=Olá! Gostaria de saber mais sobre as bicicletas aro 29 e 26.",
  },
];

export default function CatalogSection() {
  return (
    <section id="catalogo" className="py-20 md:py-32 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider font-body">
            Catálogo
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading mt-3 mb-6">
            Nossas <span className="text-primary">bicicletas</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Confira nossos modelos e encontre a bike perfeita para você.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bikes.map((bike, i) => (
            <motion.div
              key={bike.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={bike.image}
                  alt={bike.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold font-heading mb-2">{bike.name}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
                  {bike.description}
                </p>
                <Button
                  asChild
                  className="w-full rounded-full font-semibold gap-2"
                >
                  <a href={bike.whatsapp} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4" />
                    Quero essa
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}