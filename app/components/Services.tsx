"use client";
// app/components/Services.tsx
import { 
  Package, 
  BarChart3, 
  Users, 
  FileText, 
  Clock, 
  Shield, 
  Truck, 
  Globe, 
  Navigation,
  CheckCircle,
  Zap,
  Target
} from 'lucide-react';

const services = [
  {
    icon: <Package className="w-10 h-10" />,
    title: "Agenciamento de Mercadorias",
    description: "Gestão completa de mercadorias em trânsito, com foco em segurança e rastreabilidade",
    features: ["Rastreamento 24/7", "Gestão de risco", "Documentação integrada"],
    color: "from-blue-600 to-blue-700",
    iconBg: "bg-blue-900/50",
    gradient: "bg-gradient-to-br from-blue-900/20 to-blue-800/10"
  },
  {
    icon: <BarChart3 className="w-10 h-10" />,
    title: "Consultoria Logística",
    description: "Planejamento estratégico de rotas, prazos e custos para otimização máxima",
    features: ["Análise de rotas", "Otimização de custos", "Planejamento estratégico"],
    color: "from-emerald-600 to-emerald-700",
    iconBg: "bg-emerald-900/50",
    gradient: "bg-gradient-to-br from-emerald-900/20 to-emerald-800/10"
  },
  {
    icon: <Users className="w-10 h-10" />,
    title: "Parcerias Comerciais",
    description: "Conexão estratégica com operadores nacionais e internacionais",
    features: ["Rede global", "Negociações", "Parcerias estratégicas"],
    color: "from-purple-600 to-purple-700",
    iconBg: "bg-purple-900/50",
    gradient: "bg-gradient-to-br from-purple-900/20 to-purple-800/10"
  },
  {
    icon: <FileText className="w-10 h-10" />,
    title: "Gestão Documental",
    description: "Tratamento especializado de documentação alfandegária e logística",
    features: ["Processamento ágil", "Conformidade legal", "Digitalização"],
    color: "from-amber-600 to-amber-700",
    iconBg: "bg-amber-900/50",
    gradient: "bg-gradient-to-br from-amber-900/20 to-amber-800/10"
  },
  {
    icon: <Clock className="w-10 h-10" />,
    title: "Monitoramento de Cargas",
    description: "Acompanhamento em tempo real e relatórios operacionais detalhados",
    features: ["Tempo real", "Alertas automáticos", "Relatórios personalizados"],
    color: "from-cyan-600 to-cyan-700",
    iconBg: "bg-cyan-900/50",
    gradient: "bg-gradient-to-br from-cyan-900/20 to-cyan-800/10"
  },
  {
    icon: <Shield className="w-10 h-10" />,
    title: "Coordenação Portuária",
    description: "Coordenação completa de procedimentos para chegada, estadia e partida de navios",
    features: ["Coordenação portuária", "Logística de tripulação", "Gestão de escala"],
    color: "from-indigo-600 to-indigo-700",
    iconBg: "bg-indigo-900/50",
    gradient: "bg-gradient-to-br from-indigo-900/20 to-indigo-800/10"
  }
];

export default function Services() {
  return (
    <section id="services" className="mb-20 scroll-mt-20">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="relative inline-block mb-6">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-full blur-xl"></div>
          <div className="relative p-4 bg-gradient-to-br from-blue-900/80 to-cyan-900/80 rounded-2xl border border-blue-700/30 shadow-lg">
            <Truck className="w-12 h-12 text-blue-300" />
          </div>
        </div>
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
            🚚 Serviços Oferecidos
          </span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 mx-auto rounded-full mb-4"></div>
        <p className="text-slate-300 max-w-3xl mx-auto text-lg">
          Soluções logísticas completas e personalizadas para atender todas as suas necessidades
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="group relative"
          >
            {/* Glow Effect */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.color} rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
            
            {/* Service Card */}
            <div className="relative glass-card rounded-2xl p-8 border border-slate-700/50 h-full hover:border-slate-600/70 transition-all duration-500 hover:-translate-y-2">
              {/* Icon */}
              <div className="mb-6">
                <div className={`p-4 ${service.iconBg} rounded-xl w-fit border border-slate-700/50 mb-4`}>
                  <div className="text-white">
                    {service.icon}
                  </div>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-cyan-300 transition-all duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-slate-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className={`${service.gradient} rounded-xl p-4 mb-6 border border-slate-700/30`}>
                <h4 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Inclui
                </h4>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex} 
                      className="flex items-center text-sm text-slate-300"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="flex items-center justify-between">
                <button className="text-sm font-medium text-blue-300 hover:text-blue-200 transition-colors flex items-center gap-2 group/btn">
                  <span>Saiba mais</span>
                  <div className="w-0 group-hover/btn:w-4 transition-all duration-300 overflow-hidden">
                    <Navigation className="w-4 h-4" />
                  </div>
                </button>
                <div className="text-slate-500 group-hover:text-slate-300 transition-colors">
                  <Zap className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Benefits Section */}
      <div className="glass-card rounded-2xl p-8 md:p-12 border border-slate-700/50 mb-16">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Benefícios dos Nossos Serviços
            </span>
          </h3>
          <p className="text-slate-300 max-w-3xl mx-auto">
            Por que escolher a ADM para suas necessidades logísticas
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Target className="w-8 h-8 text-blue-300" />,
              title: "Eficiência Operacional",
              description: "Processos otimizados que reduzem custos e aumentam produtividade"
            },
            {
              icon: <Shield className="w-8 h-8 text-emerald-300" />,
              title: "Segurança Garantida",
              description: "Proteção total das suas mercadorias em todas as etapas"
            },
            {
              icon: <Globe className="w-8 h-8 text-purple-300" />,
              title: "Cobertura Global",
              description: "Atuação nacional e internacional com rede de parceiros"
            }
          ].map((benefit, index) => (
            <div 
              key={index} 
              className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg mr-4">
                  {benefit.icon}
                </div>
                <h4 className="text-lg font-bold text-white">{benefit.title}</h4>
              </div>
              <p className="text-slate-300">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Process Flow */}
      {/* Process Flow - Fluxo de Trabalho */}
<div className="mb-20">
  <div className="text-center mb-12">
    <div className="inline-flex items-center gap-3 mb-4">
      <div className="h-px w-8 bg-gradient-to-r from-transparent to-blue-500"></div>
      <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Processo Eficiente</span>
      <div className="h-px w-8 bg-gradient-to-l from-transparent to-cyan-500"></div>
    </div>
    <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
      <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
        Fluxo de Trabalho Integrado
      </span>
    </h3>
    <p className="text-slate-300 max-w-2xl mx-auto">
      Da análise à entrega, cada etapa é cuidadosamente planejada e executada
    </p>
  </div>

  <div className="relative">
    {/* Timeline Line - Efeito mais moderno */}
    <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-6 bottom-6 w-1 bg-gradient-to-b from-blue-500 via-cyan-500 to-blue-500 rounded-full shadow-lg shadow-blue-500/20"></div>
    
    {/* Marcadores na linha do tempo */}
    <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-0 w-3 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-lg shadow-cyan-500/50"></div>
    <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 bottom-0 w-3 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-lg shadow-blue-500/50"></div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {[
        { 
          step: "01", 
          title: "Análise Detalhada", 
          description: "Avaliação completa das necessidades específicas do cliente e análise logística",
          icon: "🔍"
        },
        { 
          step: "02", 
          title: "Planejamento Estratégico", 
          description: "Desenvolvimento da estratégia logística personalizada e definição de processos",
          icon: "📋"
        },
        { 
          step: "03", 
          title: "Execução Precisa", 
          description: "Implementação eficiente dos processos definidos com monitoramento em tempo real",
          icon: "⚡"
        },
        { 
          step: "04", 
          title: "Monitoramento Contínuo", 
          description: "Acompanhamento 24/7 da operação com indicadores de desempenho",
          icon: "📊"
        },
        { 
          step: "05", 
          title: "Otimização Contínua", 
          description: "Análise de dados e ajustes para melhoria constante da eficiência",
          icon: "🚀"
        },
        { 
          step: "06", 
          title: "Relatórios Detalhados", 
          description: "Documentação completa e análise de resultados para tomada de decisões",
          icon: "📈"
        }
      ].map((process, index) => (
        <div 
          key={index} 
          className={`relative group ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12 lg:mt-16'}`}
          data-aos="fade-up"
          data-aos-delay={index * 100}
        >
          {/* Conector para linha do tempo */}
          <div className={`hidden lg:block absolute top-1/2 w-12 h-px bg-gradient-to-r ${index % 2 === 0 ? 'right-0 to-transparent from-cyan-500/50' : 'left-0 from-transparent to-cyan-500/50'}`}></div>
          
          {/* Ponto na linha do tempo */}
          <div className="hidden lg:block absolute top-1/2 transform -translate-y-1/2 left-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full border-2 border-slate-900 shadow-lg shadow-cyan-500/30 z-10"></div>

          <div className="relative">
            {/* Efeito de brilho no hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-xl p-6 border border-slate-700/30 hover:border-cyan-500/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-cyan-500/10">
              <div className="flex items-start gap-4">
                {/* Número do passo com efeito */}
                <div className="relative flex-shrink-0">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                  <div className="relative w-14 h-14 bg-gradient-to-br from-blue-700 to-cyan-600 rounded-xl flex flex-col items-center justify-center shadow-lg">
                    <span className="text-xs text-cyan-200 font-semibold">PASSO</span>
                    <span className="text-xl font-bold text-white">{process.step}</span>
                  </div>
                </div>

                {/* Conteúdo */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{process.icon}</span>
                    <h4 className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {process.title}
                    </h4>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {process.description}
                  </p>
                </div>
              </div>

              {/* Indicador de progresso */}
              <div className="mt-4 pt-4 border-t border-slate-700/30">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Progresso</span>
                  <span className="text-cyan-400 font-semibold">
                    {Math.round((index + 1) / 6 * 100)}% completo
                  </span>
                </div>
                <div className="mt-2 h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-1000"
                    style={{ width: `${((index + 1) / 6) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

      {/* CTA Section */}
      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-r from-blue-900/10 via-cyan-900/10 to-blue-900/10 rounded-2xl blur-xl"></div>
        <div className="relative glass-card rounded-2xl p-8 md:p-12 border border-slate-700/50">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl mb-6 border border-blue-700/30">
              <Package className="w-12 h-12 text-cyan-300" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Pronto para otimizar sua logística?
            </h3>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
              Entre em contato para uma consultoria gratuita e descubra como podemos transformar 
              sua operação logística com soluções personalizadas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const contactSection = document.querySelector('#contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 font-medium text-lg shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                Solicitar Orçamento
              </button>
              <button
                onClick={() => {
                  window.location.href = 'tel:+258847593054';
                }}
                className="bg-gradient-to-br from-slate-800 to-slate-900 text-white px-8 py-4 rounded-xl hover:from-slate-700 hover:to-slate-800 transition-all duration-300 border border-slate-700 hover:border-slate-600 text-lg shadow-lg hover:-translate-y-1"
              >
                Ligar Agora
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}