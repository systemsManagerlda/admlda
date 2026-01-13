"use client";
// app/components/Footer.tsx
import Image from "next/image";
import {
  Ship,
  Phone,
  Mail,
  MapPin,
  Globe,
  Clock,
  Facebook,
  Linkedin,
  Instagram,
  Twitter,
  ArrowUp,
  Shield,
  CheckCircle,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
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
                </button>
              </div>
              <div className="ml-4">
                <span className="text-2xl font-bold text-white">ADM</span>
                <span className="block text-sm text-blue-300">
                  Agenciamento & Logística
                </span>
              </div>
            </div>
            <p className="text-slate-300 mb-6 max-w-md">
              Líder em soluções logísticas integradas e agenciamento naval em
              Moçambique, conectando empresas aos mercados com excelência,
              segurança e eficiência.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-slate-400">
                <Shield className="w-4 h-4" />
                <span>Certificado</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-400">
                <CheckCircle className="w-4 h-4" />
                <span>ISO 9001</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {[
                { label: "🏢 Sobre a ADM", href: "#about" },
                { label: "🚚 Nossos Serviços", href: "#services" },
                { label: "📈 Diferenciais", href: "#advantages" },
                { label: "💡 Valores", href: "#values" },
                { label: "📞 Contato", href: "#contact" },
              ].map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-blue-300 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Serviços</h3>
            <ul className="space-y-3">
              {[
                "Agenciamento de Mercadorias",
                "Consultoria Logística",
                "Parcerias Comerciais",
                "Gestão Documental",
                "Monitoramento de Cargas",
                "Coordenação Portuária",
              ].map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-cyan-300 transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contactos</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg">
                  <Phone className="w-4 h-4 text-blue-300" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Telefone</p>
                  <p className="text-white font-medium">+258 84 75 93 054</p>
                  <p className="text-slate-300 text-sm">+258 87 75 93 054</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg">
                  <Mail className="w-4 h-4 text-blue-300" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <a
                    href="mailto:servicelogistic@admlda.co.mz"
                    className="text-white font-medium hover:text-blue-300 transition-colors"
                  >
                    servicelogistic@admlda.co.mz
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg">
                  <MapPin className="w-4 h-4 text-blue-300" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Localização</p>
                  <p className="text-white font-medium">Sofala, Moçambique</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social & Business Hours */}
        <div className="grid md:grid-cols-2 gap-8 mt-12 pt-12 border-t border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-white mb-4">
              Horário Comercial
            </h3>
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-cyan-300" />
                    <span className="text-slate-300">Segunda - Sexta</span>
                  </div>
                  <span className="text-white font-medium">8h - 18h</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 ml-8">Sábado</span>
                  <span className="text-slate-400">9h - 13h</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 ml-8">Domingo</span>
                  <span className="text-slate-400">Fechado</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4">Siga-nos</h3>
            <div className="flex space-x-4">
              {[
                {
                  icon: <Facebook className="w-5 h-5" />,
                  label: "Facebook",
                  color: "hover:bg-blue-600",
                },
                {
                  icon: <Linkedin className="w-5 h-5" />,
                  label: "LinkedIn",
                  color: "hover:bg-blue-700",
                },
                {
                  icon: <Instagram className="w-5 h-5" />,
                  label: "Instagram",
                  color: "hover:bg-pink-600",
                },
                {
                  icon: <Twitter className="w-5 h-5" />,
                  label: "Twitter",
                  color: "hover:bg-sky-500",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className={`group flex items-center justify-center w-12 h-12 bg-slate-800 rounded-xl border border-slate-700 hover:border-slate-600 transition-all duration-300 ${social.color}`}
                  aria-label={social.label}
                >
                  <div className="text-slate-400 group-hover:text-white transition-colors">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-semibold text-slate-400 mb-3">
                Website
              </h4>
              <a
                href="https://www.admlda.co.mz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-blue-300 hover:text-blue-200 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>www.admlda.co.mz</span>
              </a>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <h3 className="text-lg font-bold text-white mb-6 text-center">
            Certificações e Parcerias
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { label: "ANM", description: "Autoridade Marítima Nacional" },
              { label: "AICL", description: "Associação Industrial" },
              { label: "CCI", description: "Câmara de Comércio" },
              { label: "ISO 9001", description: "Qualidade" },
              { label: "ISO 14001", description: "Ambiental" },
            ].map((cert, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-4 text-center border border-slate-700/50 min-w-[120px] hover:border-blue-500/30 transition-colors"
              >
                <div className="text-lg font-bold text-blue-300 mb-1">
                  {cert.label}
                </div>
                <div className="text-xs text-slate-400">{cert.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-slate-500 text-sm">
                &copy; {currentYear} ADM - Agenciamento de Mercadorias em
                Trânsito.
                <span className="hidden sm:inline">
                  {" "}
                  Todos os direitos reservados.
                </span>
              </p>
              <p className="text-slate-600 text-xs mt-1">
                CNPJ: XX.XXX.XXX/XXXX-XX • Registro Comercial: XXX-XXXX
              </p>
            </div>

            <div className="flex items-center space-x-6">
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
              >
                Política de Privacidade
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
              >
                Termos de Serviço
              </a>
              <button
                onClick={scrollToTop}
                className="flex items-center space-x-2 text-blue-300 hover:text-blue-200 transition-colors group"
              >
                <span className="text-sm">Voltar ao topo</span>
                <div className="p-2 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg group-hover:from-blue-900/50 group-hover:to-cyan-900/50 transition-all">
                  <ArrowUp className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Watermark */}
      <div className="bg-slate-950 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-700 text-xs">
            Desenvolvido com ❤️ para transformar a logística em Moçambique
          </p>
        </div>
      </div>
    </footer>
  );
}
