// placeholder
import React from "react";
import { motion } from "framer-motion";
import { MapPin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const INSTAGRAM_URL = "https://www.instagram.com/bicycle_sg/";
const MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.1!2d-43.05!3d-22.82!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sEstr.+Raul+Veiga%2C+2083+-+loja+8+-+Bandeirantes%2C+S%C3%A3o+Gon%C3%A7alo+-+RJ%2C+24710-550!5e0!3m2!1spt-BR!2sbr!4v1";

export default function IntegrationsSection() {
  return (
    <section id="localizacao" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider font-body">
            Onde estamos
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading mt-3 mb-6">
            Venha nos <span className="text-primary">visitar</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-border shadow-lg h-80 lg:h-full min-h-[320px]"
          >
            <iframe
              src="https://maps.google.com/maps?q=Bicycle+Consertos+e+Vendas+São+Gonçalo+RJ&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Bicycle"
            />
          </motion.div>

          {/* Info + Instagram */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Address card */}
            <div className="bg-card rounded-2xl p-8 border border-border flex-1">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading mb-2">Nosso endereço</h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    Estr. Raul Veiga, 2083 - loja 8<br />
                    Bandeirantes, São Gonçalo - RJ<br />
                    CEP: 24710-550<br />
                    Jardim Miriambi
                  </p>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Bicycle+Consertos+e+Vendas+São+Gonçalo+RJ"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold text-sm hover:underline font-body"
              >
                Abrir no Google Maps →
              </a>
            </div>

            {/* Instagram card */}
            <div className="bg-card rounded-2xl p-8 border border-border flex-1">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading mb-2">Siga no Instagram</h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    Acompanhe nossas novidades, bikes e promoções no nosso Instagram.
                  </p>
                </div>
              </div>
              <Button
                asChild
                variant="outline"
                className="rounded-full font-semibold gap-2"
              >
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-4 h-4" />
                  @bicycle_sg
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}