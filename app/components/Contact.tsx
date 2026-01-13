// app/components/Contact.tsx
'use client';

import { 
  MapPin, 
  Mail, 
  Phone, 
  Globe, 
  Clock, 
  MessageSquare,
  Send,
  User,
  Building,
  FileText,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "📍 Sede",
      content: "Sofala, Moçambique",
      details: "Centro logístico estratégico",
      action: () => window.open('https://maps.google.com/?q=Sofala,Moçambique', '_blank'),
      color: "from-blue-600 to-cyan-500"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "📧 Email",
      content: "servicelogistic@admlda.co.mz",
      details: "Resposta em até 24h",
      action: () => window.location.href = 'mailto:servicelogistic@admlda.co.mz?subject=Contato via Site ADM',
      color: "from-emerald-600 to-green-500"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "📞 Telefone",
      content: (
        <div className="space-y-1">
          <p className="text-white font-medium">+258 84 75 93 054</p>
          <p className="text-slate-300">+258 87 75 93 054</p>
        </div>
      ),
      details: "Atendimento direto",
      action: () => window.location.href = 'tel:+258847593054',
      color: "from-purple-600 to-pink-500"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "🌐 Website",
      content: "www.admlda.co.mz",
      details: "Mais informações",
      action: () => window.open('https://www.admlda.co.mz', '_blank'),
      color: "from-orange-600 to-amber-500"
    }
  ];

  const services = [
    "Agenciamento de Mercadorias",
    "Consultoria Logística",
    "Parcerias Comerciais",
    "Gestão Documental",
    "Monitoramento de Cargas",
    "Coordenação Portuária",
    "Outro"
  ];

  return (
    <section id="contact" className="scroll-mt-20">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="relative inline-block mb-6">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-full blur-xl"></div>
          <div className="relative p-4 bg-gradient-to-br from-blue-900/80 to-cyan-900/80 rounded-2xl border border-blue-700/30 shadow-lg">
            <MessageSquare className="w-12 h-12 text-cyan-300" />
          </div>
        </div>
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
            📞 Contato Corporativo
          </span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 mx-auto rounded-full mb-4"></div>
        <p className="text-slate-300 max-w-3xl mx-auto text-lg">
          Entre em contato para soluções logísticas personalizadas e suporte especializado
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="space-y-8">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {contactInfo.map((info, index) => (
              <button
                key={index}
                onClick={info.action}
                className="group relative overflow-hidden"
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${info.color} rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                <div className="relative glass-card rounded-xl p-6 border border-slate-700/50 h-full hover:border-slate-600/70 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start mb-4">
                    <div className={`p-3 bg-gradient-to-br ${info.color} rounded-lg mr-4`}>
                      <div className="text-white">
                        {info.icon}
                      </div>
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-white mb-1">{info.title}</h3>
                      <p className="text-sm text-slate-400">{info.details}</p>
                    </div>
                  </div>
                  <div className="text-white font-medium">
                    {info.content}
                  </div>
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Business Hours */}
          <div className="glass-card rounded-2xl p-8 border border-slate-700/50">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-xl mr-4">
                <Clock className="w-6 h-6 text-cyan-300" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Horário de Atendimento</h3>
                <p className="text-sm text-slate-400">Estamos aqui para ajudar</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { day: "Segunda - Sexta", time: "08:00 - 18:00", status: "Aberto" },
                { day: "Sábado", time: "09:00 - 13:00", status: "Atendimento limitado" },
                { day: "Domingo", time: "Fechado", status: "Emergências apenas" }
              ].map((schedule, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg border border-slate-700/30"
                >
                  <div>
                    <span className="font-medium text-white">{schedule.day}</span>
                    <p className="text-sm text-slate-400">{schedule.time}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    schedule.status === 'Aberto' 
                      ? 'bg-emerald-900/30 text-emerald-300' 
                      : schedule.status === 'Atendimento limitado'
                      ? 'bg-amber-900/30 text-amber-300'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {schedule.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 rounded-2xl p-8 border border-blue-700/30">
            <div className="text-center">
              <div className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-xl mb-4">
                <Phone className="w-6 h-6 text-cyan-300" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Emergência 24/7</h3>
              <p className="text-slate-300 text-sm mb-4">
                Para situações urgentes fora do horário comercial
              </p>
              <button
                onClick={() => window.location.href = 'tel:+258847593054'}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Ligar para Emergência
              </button>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-card rounded-2xl p-8 border border-slate-700/50">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">Envie sua Mensagem</h3>
            <p className="text-slate-300">
              Preencha o formulário abaixo e nossa equipe entrará em contato em breve
            </p>
          </div>

          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-emerald-900/30 to-green-900/30 rounded-2xl mb-6 border border-emerald-700/30">
                <CheckCircle className="w-12 h-12 text-emerald-300" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">Mensagem Enviada!</h4>
              <p className="text-slate-300 mb-8">
                Obrigado pelo seu contato. Nossa equipe responderá em até 24 horas úteis.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="text-blue-300 hover:text-blue-200 font-medium"
              >
                Enviar nova mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Seu Nome *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="Digite seu nome"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Building className="w-4 h-4" />
                    Empresa
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="Nome da empresa"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="seu@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="+258 XX XXX XXXX"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Serviço de Interesse *
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all appearance-none"
                >
                  <option value="" className="bg-slate-800">Selecione um serviço</option>
                  {services.map((service, index) => (
                    <option key={index} value={service} className="bg-slate-800">
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">
                  Mensagem *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                  placeholder="Descreva suas necessidades logísticas..."
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 font-medium text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Enviando...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" />
                      Enviar Mensagem
                    </span>
                  )}
                </button>
              </div>

              <p className="text-sm text-slate-500 text-center">
                * Campos obrigatórios. Seus dados estão seguros conosco.
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Map Location */}
      <div className="mt-16 glass-card rounded-2xl overflow-hidden border border-slate-700/50">
  <div className="p-8 border-b border-slate-700/50">
    <h3 className="text-xl font-bold text-white mb-2">📍 Nossa Localização</h3>
    <p className="text-slate-300">
      Estamos estrategicamente localizados em Sofala, no coração das rotas logísticas de Moçambique
    </p>
  </div>
  
  {/* Container do Mapa */}
  <div className="h-96 relative overflow-hidden">
    {/* Google Maps Embed */}
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7640.811438890083!2d34.84494441711878!3d-19.842712434276743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1f2f50a4ed10a85f%3A0x40f89d10ed26e2a6!2sSofala%2C%20Mozambique!5e0!3m2!1sen!2spt!4v1695076800000!5m2!1sen!2spt"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="absolute inset-0"
      title="Localização da ADM - Sofala, Moçambique"
    ></iframe>
    
    {/* Overlay de informações no canto inferior direito */}
    <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-sm rounded-xl p-4 max-w-xs border border-slate-700/50 shadow-2xl">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-lg">
          <MapPin className="w-5 h-5 text-cyan-300" />
        </div>
        <div>
          <p className="text-white font-medium">Sofala, Moçambique</p>
          <p className="text-slate-300 text-sm">Província de Sofala</p>
        </div>
      </div>
      <button
        onClick={() => window.open('https://maps.google.com/?q=Sofala,Moçambique', '_blank')}
        className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-2.5 rounded-lg hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 text-sm font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
      >
        <Globe className="w-4 h-4" />
        Abrir no Google Maps
      </button>
    </div>
    
    {/* Marcador personalizado no centro do mapa */}
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
      <div className="relative">
        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
          <MapPin className="w-6 h-6 text-white" />
        </div>
        <div className="absolute -inset-4 bg-blue-600/20 rounded-full blur-md"></div>
      </div>
    </div>
  </div>
  
  {/* Informações abaixo do mapa */}
  <div className="p-6 bg-gradient-to-r from-slate-900/50 to-slate-800/50 border-t border-slate-700/50">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-900/30 rounded-lg">
          <Clock className="w-5 h-5 text-blue-300" />
        </div>
        <div>
          <p className="text-sm text-slate-400">Horário</p>
          <p className="text-white font-medium">Seg-Sex: 8h-18h</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="p-2 bg-cyan-900/30 rounded-lg">
          <Phone className="w-5 h-5 text-cyan-300" />
        </div>
        <div>
          <p className="text-sm text-slate-400">Telefone</p>
          <p className="text-white font-medium">+258 84 75 93 054</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-900/30 rounded-lg">
          <Mail className="w-5 h-5 text-blue-300" />
        </div>
        <div>
          <p className="text-sm text-slate-400">E-mail</p>
          <p className="text-white font-medium">servicelogistic@admlda.co.mz</p>
        </div>
      </div>
    </div>
  </div>
</div>

      {/* Social Proof */}
      <div className="mt-12 text-center">
        <div className="inline-flex items-center justify-center gap-4 p-4 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700/50">
          <div className="text-slate-300">
            <span className="font-bold text-white">500+</span> empresas já confiaram na ADM
          </div>
          <div className="h-6 w-px bg-slate-700"></div>
          <div className="text-slate-300">
            <span className="font-bold text-white">98%</span> satisfação dos clientes
          </div>
          <div className="h-6 w-px bg-slate-700"></div>
          <div className="text-slate-300">
            <span className="font-bold text-white">24h</span> resposta garantida
          </div>
        </div>
      </div>
    </section>
  );
}