import React from "react";
import { Phone, MapPin, Instagram } from "lucide-react";
import { MessageCircle } from 'lucide-react';


const LOGO_URL = "https://media.base44.com/images/public/69ecf10a71e13d72c0197018/5ce82e996_logo-removebg-preview.png";
const INSTAGRAM_URL = "https://www.instagram.com/bicycle_sg/";
const WHATSAPP_LINK = "https://wa.me/5521966260499";
const GUSTAVO_INSTAGRAM = "https://www.instagram.com/dedsec.jar/";
const GUSTAVO_WHATSAPP = "https://wa.me/5521987018600";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <img src={LOGO_URL} alt="Bicycle Logo" className="h-14 w-auto mb-4 brightness-0 invert" />
            <p className="text-background/60 font-body text-sm leading-relaxed">
              Sua loja de bicicletas em São Gonçalo. Venda, conserto e personalização de bikes.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold font-heading text-lg mb-4">Contato</h4>
            <div className="space-y-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors text-sm font-body"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                +55 (21) 96626-0499
              </a>
              <div className="flex items-start gap-3 text-background/70 text-sm font-body">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>
                  Estr. Raul Veiga, 2083 - loja 8<br />
                  Bandeirantes, São Gonçalo - RJ<br />
                  24710-550
                </span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold font-heading text-lg mb-4">Redes Sociais</h4>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-background/70 hover:text-primary transition-colors text-sm font-body"
            >
              <div className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </div>
              @bicycle_sg
            </a>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center">
          <p className="text-background/40 text-sm font-body">
            © {new Date().getFullYear()} Bicycle. Todos os direitos reservados.
          </p>
        </div>

        <div className="border-t border-background/10 mt-6 pt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <p className="text-background/40 text-sm font-body">Site feito por Gustavo Borges</p>
          <a
            href={GUSTAVO_INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity"
          >
            <Instagram className="w-3.5 h-3.5" />
            Instagram
          </a>
          <a
            href={GUSTAVO_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity"
          >
            <MessageCircle  className="w-3.5 h-3.5" />
            Whatsapp
          </a>
        </div>
      </div>
    </footer>
  );
}