import React from "react";
import { motion } from "framer-motion";
import { Shield, Wrench, Heart } from "lucide-react";

const features = [
  {
    icon: Wrench,
    title: "Especialização em Bikes",
    description: "Anos de experiência em venda, montagem e conserto de bicicletas de todos os tipos e modelos.",
  },
  {
    icon: Heart,
    title: "Atendimento Personalizado",
    description: "Cada cliente é único. Ouvimos suas necessidades para encontrar a bike perfeita para você.",
  },
  {
    icon: Shield,
    title: "Qualidade e Confiança",
    description: "Trabalhamos apenas com peças de qualidade e garantimos o melhor resultado em cada serviço.",
  },
];

export default function AboutSection() {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider font-body">
            Sobre nós
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading mt-3 mb-6">
            Mais que uma loja,{" "}
            <span className="text-primary">uma paixão</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto leading-relaxed">
            A Bicycle é referência em São Gonçalo quando o assunto é bicicleta. 
            Oferecemos venda de bikes novas e reformadas, além de serviços completos de 
            manutenção e personalização.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative bg-card rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">{feature.title}</h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}