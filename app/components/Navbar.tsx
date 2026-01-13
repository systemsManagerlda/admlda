"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, Phone, Mail, ChevronDown, Globe, Clock } from "lucide-react";
import Image from "next/image";

const navItems = [
  { label: "Sobre", href: "#about" },
  { label: "Missão & Visão", href: "#mission-vision" },
  { label: "Valores", href: "#values" },
  { label: "Serviços", href: "#services" },
  { label: "Diferenciais", href: "#advantages" },
  { label: "Contacto", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Atualizar secção ativa
      const sections = navItems.map((item) => item.href.substring(1));
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) {
        setActiveSection(`#${current}`);
      } else if (window.scrollY < 100) {
        setActiveSection("");
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    setActiveSection(href);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSection("");
    setIsOpen(false);
  };

  return (
    <>
      {/* Barra Superior */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 border-b border-blue-800/30">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <div className="flex items-center flex-wrap justify-center gap-4 md:gap-6">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-blue-700/30 rounded">
                  <Phone className="w-3.5 h-3.5 text-blue-300" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-blue-200">
                    Ligue agora
                  </span>
                  <span className="text-xs text-blue-100">
                    +258 84 75 93 054
                  </span>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-2">
                <div className="p-1 bg-blue-700/30 rounded">
                  <Mail className="w-3.5 h-3.5 text-blue-300" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-blue-200">
                    E-mail
                  </span>
                  <span className="text-xs text-blue-100">
                    servicelogistic@admlda.co.mz
                  </span>
                </div>
              </div>
              <div className="hidden lg:flex items-center gap-2">
                <div className="p-1 bg-blue-700/30 rounded">
                  <Globe className="w-3.5 h-3.5 text-blue-300" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-blue-200">
                    Localização
                  </span>
                  <span className="text-xs text-blue-100">
                    Sofala, Moçambique
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm bg-blue-800/20 px-3 py-1 rounded-full border border-blue-700/30">
                <Clock className="w-3.5 h-3.5 text-blue-300" />
                <span className="text-blue-100 hidden sm:inline">
                  Seg-Sex: 8h-18h
                </span>
                <span className="text-blue-100 sm:hidden">8h-18h</span>
              </div>
              <button
                onClick={() => handleNavClick("#contact")}
                className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-sky-500 text-white px-3 py-1.5 rounded-lg hover:from-blue-700 hover:to-sky-600 transition-all duration-300 text-xs font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <Phone className="w-3 h-3" />
                Contacto Rápido
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navegação Principal */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-slate-800/50"
            : "bg-slate-900 border-b border-slate-800/30"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logótipo */}
            <div className="flex items-center">
              <button
                onClick={scrollToTop}
                className="flex items-center gap-3 group"
              >
                <div className="relative">
                  {/* Logo da empresa - sem fundo azul e com tamanho ajustado */}
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16">
                    <Image
                      src={"/logo.png"}
                      alt="ADM - Agência e Logística"
                      fill
                      className="object-contain drop-shadow-lg group-hover:drop-shadow-xl transition-all duration-300"
                      priority
                      sizes="(max-width: 640px) 3rem, (max-width: 768px) 3.5rem, 4rem"
                    />
                  </div>
                  {/* Efeito de brilho suave - opcional */}
                  <div className="absolute -inset-2 bg-gradient-to-br from-blue-600/20 to-sky-500/20 rounded-xl blur-md group-hover:blur-lg transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                    ADM
                  </span>
                  <span className="text-xs text-slate-300 group-hover:text-slate-200 transition-colors">
                    Agência & Logística
                  </span>
                </div>
              </button>
            </div>

            {/* Navegação Desktop */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 relative ${
                    activeSection === item.href
                      ? "text-white bg-gradient-to-r from-blue-900/50 to-sky-900/50"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                >
                  <div className="flex items-center">
                    {item.label}
                    {activeSection === item.href && (
                      <ChevronDown className="w-4 h-4 ml-1.5 transform rotate-180" />
                    )}
                  </div>
                  {activeSection === item.href && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-sky-400 rounded-t-full"></div>
                  )}
                </button>
              ))}
              <button
                onClick={() => handleNavClick("#contact")}
                className="ml-2 bg-gradient-to-r from-blue-600 to-sky-500 text-white px-6 py-2.5 rounded-lg hover:from-blue-700 hover:to-sky-600 transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Orçamento Grátis
              </button>
            </div>

            {/* Botão do menu móvel */}
            <div className="lg:hidden flex items-center gap-3">
              <button
                onClick={() => handleNavClick("#contact")}
                className="bg-gradient-to-r from-blue-600 to-sky-500 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-sky-600 transition-colors text-sm font-medium shadow-lg"
              >
                Contacto
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors"
                aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              >
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Navegação Móvel */}
          {isOpen && (
            <div
              ref={menuRef}
              className="lg:hidden absolute left-0 right-0 mx-4 bg-slate-900 border border-slate-700 shadow-2xl rounded-xl mt-2 animate-in slide-in-from-top-5 duration-300"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-white">Navegação</h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-300 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-1 mb-6">
                  {navItems.map((item) => (
                    <button
                      key={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                        activeSection === item.href
                          ? "bg-gradient-to-r from-blue-900/50 to-sky-900/50 text-white"
                          : "text-slate-300 hover:text-white hover:bg-slate-800"
                      }`}
                    >
                      <span className="font-medium">{item.label}</span>
                      {activeSection === item.href && (
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-sky-400 rounded-full"></div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 mb-6 border border-slate-700">
                  <h4 className="font-bold text-white mb-4">Contacto Rápido</h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-br from-blue-900/50 to-sky-900/50 rounded-lg">
                        <Phone className="w-4 h-4 text-blue-300" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Telefone</p>
                        <p className="font-medium text-white">
                          +258 84 75 93 054
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-br from-blue-900/50 to-sky-900/50 rounded-lg">
                        <Mail className="w-4 h-4 text-blue-300" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">E-mail</p>
                        <p className="font-medium text-white">
                          servicelogistic@admlda.co.mz
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-br from-blue-900/50 to-sky-900/50 rounded-lg">
                        <Globe className="w-4 h-4 text-blue-300" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Localização</p>
                        <p className="font-medium text-white">
                          Sofala, Moçambique
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleNavClick("#contact")}
                  className="w-full bg-gradient-to-r from-blue-600 to-sky-500 text-white py-4 rounded-xl hover:from-blue-700 hover:to-sky-600 transition-all duration-300 font-medium text-lg shadow-lg hover:shadow-xl"
                >
                  Solicitar Orçamento
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
