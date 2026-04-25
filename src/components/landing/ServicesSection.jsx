// placeholder
import React from "react";
import { motion } from "framer-motion";
import { Search, Cog, SlidersHorizontal, Paintbrush } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Revisão Completa",
    description: "Avaliação detalhada de todos os componentes da sua bike para garantir segurança e performance.",
  },
  {
    icon: Cog,
    title: "Troca de Peças",
    description: "Substituição de peças desgastadas por componentes de qualidade. Pneus, correntes, freios e mais.",
  },
  {
    icon: SlidersHorizontal,
    title: "Ajustes e Regulagens",
    description: "Ajuste fino de câmbio, freios e suspensão para que sua bike funcione como nova.",
  },
  {
    icon: Paintbrush,
    title: "Personalização",
    description: "Deixe sua bike com a sua cara. Pintura, adesivos, acessórios e customizações exclusivas.",
  },
];

export default function ServicesSection() {
  return (
    <section id="servicos" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider font-body">
            Serviços
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading mt-3 mb-6">
            Conserto e <span className="text-primary">manutenção</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Sua bike merece o melhor cuidado. Confira nossos serviços especializados.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group text-center p-8 rounded-2xl border border-border hover:border-primary/30 bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-300">
                <service.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-bold font-heading mb-3">{service.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}