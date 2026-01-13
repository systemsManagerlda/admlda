// app/components/CompetitiveAdvantages.tsx
import { 
  CheckCircle, 
  Link as LinkIcon, 
  FileText, 
  Brain, 
  Rocket, 
  Award, 
  Shield,
  TrendingUp,
  Zap,
  Users,
  Target,
  Star,
  Globe
} from 'lucide-react';

const competitiveAdvantages = [
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Confiabilidade Comprovada",
    description: "Anos de experiência garantindo a transição segura e eficiente de mercadorias",
    metrics: "99.8% de satisfação",
    color: "from-blue-600 to-blue-700",
    features: ["Segurança total", "Histórico comprovado", "Referências sólidas"]
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Rede de Parcerias Sólida",
    description: "Atuação integrada com os principais operadores logísticos e comerciais do mercado",
    metrics: "50+ parceiros estratégicos",
    color: "from-emerald-600 to-emerald-700",
    features: ["Conexões globais", "Parcerias de longo prazo", "Rede confiável"]
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Transparência Total",
    description: "Comunicação clara, rastreável e documentada em todas as etapas do processo",
    metrics: "100% rastreável",
    color: "from-cyan-600 to-cyan-700",
    features: ["Relatórios detalhados", "Comunicação constante", "Processos auditáveis"]
  },
  {
    icon: <Brain className="w-8 h-8" />,
    title: "Adaptabilidade Inteligente",
    description: "Flexibilidade excepcional para atender às exigências dinâmicas do mercado",
    metrics: "Adaptação ágil",
    color: "from-purple-600 to-purple-700",
    features: ["Soluções customizadas", "Resposta rápida", "Flexibilidade operacional"]
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: "Foco em Resultados",
    description: "Soluções estratégicas que impulsionam negócios e reduzem riscos operacionais",
    metrics: "Resultados mensuráveis",
    color: "from-orange-600 to-orange-700",
    features: ["Otimização de custos", "Aumento de eficiência", "ROI comprovado"]
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Excelência Operacional",
    description: "Processos otimizados e equipe especializada garantindo a máxima qualidade",
    metrics: "Excelência certificada",
    color: "from-indigo-600 to-indigo-700",
    features: ["Processos otimizados", "Equipe especializada", "Padrões elevados"]
  }
];

export default function CompetitiveAdvantages() {
  return (
    <section id="advantages" className="mb-20 scroll-mt-20">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="relative inline-block mb-6">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-emerald-600/20 rounded-full blur-xl"></div>
          <div className="relative p-4 bg-gradient-to-br from-blue-900/80 to-emerald-900/80 rounded-2xl border border-blue-700/30 shadow-lg">
            <TrendingUp className="w-12 h-12 text-emerald-300" />
          </div>
        </div>
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-blue-400 via-emerald-300 to-cyan-400 bg-clip-text text-transparent">
            📈 Diferenciais Competitivos
          </span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-emerald-400 to-cyan-500 mx-auto rounded-full mb-4"></div>
        <p className="text-slate-300 max-w-3xl mx-auto text-lg">
          O que nos torna a escolha preferida para soluções logísticas em Moçambique
        </p>
      </div>

      {/* Main Advantages Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {competitiveAdvantages.map((advantage, index) => (
          <div 
            key={index} 
            className="group relative"
          >
            {/* Glow Effect */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${advantage.color} rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
            
            {/* Advantage Card */}
            <div className="relative glass-card rounded-2xl p-8 border border-slate-700/50 h-full hover:border-slate-600/70 transition-all duration-500 hover:-translate-y-2">
              {/* Icon and Title */}
              <div className="flex items-start mb-6">
                <div className={`p-3 bg-gradient-to-br ${advantage.color} rounded-xl mr-4`}>
                  <div className="text-white">
                    {advantage.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{advantage.title}</h3>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm text-slate-400">{advantage.metrics}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-300 mb-6 leading-relaxed">
                {advantage.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Características
                </h4>
                <div className="flex flex-wrap gap-2">
                  {advantage.features.map((feature, featureIndex) => (
                    <span 
                      key={featureIndex} 
                      className="px-3 py-1 text-xs font-medium bg-slate-800/50 text-slate-300 rounded-full border border-slate-700/50"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute bottom-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Competitive Edge Section */}
      <div className="glass-card rounded-2xl p-8 md:p-12 border border-slate-700/50 mb-16">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-emerald-300 bg-clip-text text-transparent">
              Nossa Vantagem Competitiva
            </span>
          </h3>
          <p className="text-slate-300 max-w-3xl mx-auto">
            Combinamos tecnologia, experiência e inovação para oferecer soluções únicas
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Tecnologia de Ponta",
              description: "Sistemas avançados para gestão e rastreamento em tempo real",
              icon: "🚀",
              stats: "Processos 40% mais eficientes"
            },
            {
              title: "Expertise Local",
              description: "Conhecimento profundo do mercado moçambicano e suas particularidades",
              icon: "🎯",
              stats: "15 anos de experiência"
            },
            {
              title: "Inovação Constante",
              description: "Atualização contínua de processos e adoção de novas tecnologias",
              icon: "💡",
              stats: "Melhoria contínua"
            }
          ].map((edge, index) => (
            <div 
              key={index} 
              className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-3xl mb-4">{edge.icon}</div>
              <h4 className="text-lg font-bold text-white mb-3">{edge.title}</h4>
              <p className="text-slate-300 mb-4">{edge.description}</p>
              <div className="flex items-center gap-2 text-sm text-emerald-300">
                <TrendingUp className="w-4 h-4" />
                <span>{edge.stats}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Client Impact */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-white mb-8 text-center">
          <span className="bg-gradient-to-r from-blue-400 to-emerald-300 bg-clip-text text-transparent">
            Impacto nos Clientes
          </span>
        </h3>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { value: "30%", label: "Redução de custos", icon: "💰", color: "from-green-600 to-emerald-600" },
            { value: "50%", label: "Aumento de eficiência", icon: "⚡", color: "from-blue-600 to-cyan-600" },
            { value: "99%", label: "Satisfação do cliente", icon: "😊", color: "from-purple-600 to-pink-600" },
            { value: "24/7", label: "Suporte dedicado", icon: "🛡️", color: "from-orange-600 to-amber-600" }
          ].map((impact, index) => (
            <div 
              key={index} 
              className={`bg-gradient-to-br ${impact.color} rounded-xl p-6 text-center border border-slate-700/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="text-3xl mb-3">{impact.icon}</div>
              <div className="text-3xl font-bold text-white mb-2">{impact.value}</div>
              <p className="text-slate-100 font-medium">{impact.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="relative mb-16">
        <div className="absolute -inset-4 bg-gradient-to-r from-blue-900/10 via-emerald-900/10 to-blue-900/10 rounded-2xl blur-xl"></div>
        <div className="relative glass-card rounded-2xl p-8 md:p-12 border border-slate-700/50">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-blue-900/30 to-emerald-900/30 rounded-2xl mb-6 border border-blue-700/30">
              <Target className="w-12 h-12 text-emerald-300" />
            </div>
            <blockquote className="text-xl font-semibold text-white mb-6 leading-relaxed">
              &quot;A ADM transformou nossa operação logística com sua abordagem estratégica e 
              atenção aos detalhes. Sua confiabilidade e expertise são incomparáveis no mercado.&quot;
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                CS
              </div>
              <div>
                <p className="text-white font-medium">Carlos Silva</p>
                <p className="text-slate-400">Diretor de Operações, Grupo Comercial</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Reach */}
      <div className="glass-card rounded-2xl p-8 border border-slate-700/50">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-emerald-300 bg-clip-text text-transparent">
                Alcance Global
              </span>
            </h3>
            <p className="text-slate-300 mb-6">
              Com uma rede de parceiros internacionais, oferecemos soluções logísticas 
              que conectam Moçambique aos principais mercados globais.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Portos parceiros", value: "12+" },
                { label: "Países atendidos", value: "20+" },
                { label: "Rotas internacionais", value: "50+" },
                { label: "Clientes globais", value: "100+" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <p className="text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-emerald-600/20 rounded-full blur-xl"></div>
              <div className="relative p-8 bg-gradient-to-br from-blue-900/50 to-emerald-900/50 rounded-2xl border border-blue-700/30">
                <Globe className="w-24 h-24 text-cyan-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}