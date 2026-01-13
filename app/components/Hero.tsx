"use client";

// app/components/Hero.tsx
import { Phone, Package, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Elementos de fundo */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-2 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Logótipo/Ícone */}
          <div className="flex justify-center mb-8">
            <div className="relative w-full">
              {/* Container baseado em altura da viewport */}
              <div className="relative mx-auto h-48 sm:h-64 md:h-80 lg:h-96 xl:h-[28rem] w-auto max-w-4xl">
                <div className="relative w-full h-full">
                  <Image
                    src={"/navio.png"}
                    alt="ADM - Agência e Logística"
                    fill
                    className="object-contain"
                    priority
                    sizes="(max-width: 640px) 80vw, (max-width: 768px) 70vw, (max-width: 1024px) 60vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Título */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="gradient-text">ADM</span>
            <span className="text-foreground"> - Agência e Logística</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-slate-300 leading-relaxed">
            Ligando empresas aos mercados com excelência em
            <span className="text-blue-300 font-semibold">
              {" "}
              agência naval
            </span>{" "}
            e
            <span className="text-sky-300 font-semibold">
              {" "}
              gestão logística
            </span>{" "}
            em Moçambique
          </p>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => {
                const contactSection = document.querySelector("#contact");
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-sky-500 text-white text-lg font-bold rounded-xl hover:from-blue-700 hover:to-sky-600 transition-all duration-300 shadow-2xl hover:shadow-3xl hover:-translate-y-1"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-sky-500 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <Phone className="w-6 h-6 mr-3 relative z-10" />
              <span className="relative z-10">
                Solicitar Orçamento Gratuito
              </span>
            </button>

            <button
              onClick={() => {
                const servicesSection = document.querySelector("#services");
                if (servicesSection) {
                  servicesSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-slate-800/80 backdrop-blur-sm text-slate-100 text-lg font-medium rounded-xl hover:bg-slate-700/80 transition-all duration-300 border border-slate-700 hover:border-slate-600 hover:-translate-y-1"
            >
              <Package className="w-6 h-6 mr-3" />
              Ver Os Nossos Serviços
            </button>
          </div>

          {/* Indicador de scroll */}
          <div className="animate-bounce">
            <ChevronDown className="w-8 h-8 text-blue-400 mx-auto" />
          </div>
        </div>
      </div>
    </header>
  );
}
