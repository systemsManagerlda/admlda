"use client";
// app/components/MarketImpact.tsx
import { 
  Globe, 
  TrendingUp, 
  Target, 
  BarChart3, 
  Building2, 
  Users,
  MapPin,
  Award,
  Shield,
  Zap,
  Sparkles
} from 'lucide-react';

export default function MarketImpact() {
  return (
    <section id="impact" className="mb-20 scroll-mt-20">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="relative inline-block mb-6">
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-full blur-xl"></div>
          <div className="relative p-4 bg-gradient-to-br from-indigo-900/80 to-purple-900/80 rounded-2xl border border-indigo-700/30 shadow-lg">
            <Globe className="w-12 h-12 text-purple-300" />
          </div>
        </div>
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
            🧭 Impacto no Mercado
          </span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-indigo-500 via-purple-400 to-pink-500 mx-auto rounded-full mb-4"></div>
        <p className="text-slate-300 max-w-3xl mx-auto text-lg">
          Transformando a logística em Moçambique e criando valor para empresas e comunidades
        </p>
      </div>

      {/* Main Impact Section */}
      <div className="glass-card rounded-2xl p-8 md:p-12 border border-slate-700/50 mb-16">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-slate-300 text-center leading-relaxed mb-12">
            A <span className="text-indigo-300 font-bold">ADM</span> tem se consolidado como 
            <span className="text-purple-300 font-medium"> parceira estratégica</span> para empresas que buscam 
            <span className="text-blue-300 font-medium"> eficiência logística</span> e 
            <span className="text-emerald-300 font-medium"> segurança</span> na movimentação de mercadorias. 
            Nossa atuação tem contribuído diretamente para o 
            <span className="text-pink-300 font-medium"> fechamento de novos negócios</span>, 
            <span className="text-amber-300 font-medium"> expansão comercial</span> e 
            <span className="text-cyan-300 font-medium"> fortalecimento de cadeias logísticas</span> 
            em Moçambique e além-fronteiras.
          </p>
        </div>

        {/* Impact Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            { 
              icon: <TrendingUp className="w-8 h-8" />, 
              value: "40%", 
              label: "Crescimento Anual", 
              description: "Taxa média de crescimento nos últimos 3 anos",
              color: "from-green-600 to-emerald-700"
            },
            { 
              icon: <Building2 className="w-8 h-8" />, 
              value: "200+", 
              label: "Empresas Atendidas", 
              description: "Clientes satisfeitos em todo Moçambique",
              color: "from-blue-600 to-cyan-700"
            },
            { 
              icon: <MapPin className="w-8 h-8" />, 
              value: "5", 
              label: "Províncias", 
              description: "Cobertura nacional com presença estratégica",
              color: "from-purple-600 to-pink-700"
            },
            { 
              icon: <Target className="w-8 h-8" />, 
              value: "98%", 
              label: "Taxa de Retenção", 
              description: "Clientes que continuam conosco ano após ano",
              color: "from-orange-600 to-amber-700"
            }
          ].map((metric, index) => (
            <div 
              key={index} 
              className="group relative"
            >
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${metric.color} rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50 h-full hover:border-slate-600/70 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className={`p-3 bg-gradient-to-br ${metric.color} rounded-lg mr-4`}>
                    <div className="text-white">
                      {metric.icon}
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">{metric.value}</div>
                    <div className="text-sm text-slate-400">{metric.label}</div>
                  </div>
                </div>
                <p className="text-sm text-slate-300">{metric.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Market Leadership */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-white mb-8 text-center">
          <span className="bg-gradient-to-r from-indigo-400 to-purple-300 bg-clip-text text-transparent">
            Liderança de Mercado
          </span>
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Inovação Contínua",
              description: "Pioneiros na implementação de tecnologias logísticas avançadas em Moçambique",
              icon: <Zap className="w-10 h-10 text-amber-300" />,
              achievements: ["Primeiros em rastreamento digital", "Certificação ISO", "Prêmios de inovação"]
            },
            {
              title: "Expansão Estratégica",
              description: "Crescimento sustentável com foco em novas rotas e mercados",
              icon: <Globe className="w-10 h-10 text-cyan-300" />,
              achievements: ["Expansão regional", "Novas rotas internacionais", "Parcerias globais"]
            },
            {
              title: "Impacto Social",
              description: "Contribuição para o desenvolvimento econômico e social de Moçambique",
              icon: <Users className="w-10 h-10 text-emerald-300" />,
              achievements: ["Geração de empregos", "Capacitação local", "Desenvolvimento comunitário"]
            }
          ].map((leadership, index) => (
            <div 
              key={index} 
              className="glass-card rounded-2xl p-8 border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-br from-indigo-900/30 to-purple-900/30 rounded-xl mr-4 border border-slate-700/30">
                  {leadership.icon}
                </div>
                <h4 className="text-xl font-bold text-white">{leadership.title}</h4>
              </div>
              <p className="text-slate-300 mb-6">{leadership.description}</p>
              <div className="space-y-3">
                {leadership.achievements.map((achievement, achievementIndex) => (
                  <div key={achievementIndex} className="flex items-center text-sm text-slate-300">
                    <Sparkles className="w-4 h-4 text-purple-300 mr-3" />
                    {achievement}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Economic Impact */}
      <div className="glass-card rounded-2xl p-8 md:p-12 border border-slate-700/50 mb-16">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-purple-300 bg-clip-text text-transparent">
              Impacto Econômico
            </span>
          </h3>
          <p className="text-slate-300 max-w-3xl mx-auto">
            Contribuindo para o crescimento econômico de Moçambique através de soluções logísticas eficientes
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-indigo-300" />
              Contribuição para o PIB
            </h4>
            <div className="space-y-6">
              {[
                { sector: "Exportações", impact: "Aumento de 25%", description: "Facilitação de processos de exportação" },
                { sector: "Importações", impact: "Redução de 30%", description: "Otimização de custos de importação" },
                { sector: "Comércio Interno", impact: "Crescimento de 40%", description: "Integração de cadeias de suprimentos" },
                { sector: "Investimentos", impact: "Atração de +50M", description: "Criação de ambiente favorável a negócios" }
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-2 mr-4"></div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-bold text-white">{item.sector}</span>
                      <span className="px-2 py-1 text-xs font-medium bg-gradient-to-r from-indigo-900/50 to-purple-900/50 text-indigo-300 rounded">
                        {item.impact}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
              <Award className="w-6 h-6 text-purple-300" />
              Reconhecimento do Setor
            </h4>
            <div className="space-y-6">
              {[
                { year: "2023", recognition: "Melhor Empresa de Logística", organization: "Câmara de Comércio" },
                { year: "2022", recognition: "Excelência em Serviços", organization: "Associação Industrial" },
                { year: "2021", recognition: "Inovação Tecnológica", organization: "Ministério da Indústria" },
                { year: "2020", recognition: "Responsabilidade Social", organization: "ONU Moçambique" }
              ].map((award, index) => (
                <div 
                  key={index} 
                  className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 border border-slate-700/50 hover:border-indigo-500/30 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold text-indigo-300">{award.year}</span>
                    <Shield className="w-5 h-5 text-purple-300" />
                  </div>
                  <h5 className="text-white font-medium mb-1">{award.recognition}</h5>
                  <p className="text-sm text-slate-400">{award.organization}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Future Vision */}
      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-r from-indigo-900/10 via-purple-900/10 to-pink-900/10 rounded-2xl blur-xl"></div>
        <div className="relative glass-card rounded-2xl p-8 md:p-12 border border-slate-700/50">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-indigo-900/30 to-purple-900/30 rounded-2xl mb-6 border border-indigo-700/30">
              <Target className="w-12 h-12 text-pink-300" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                Visão para o Futuro
              </span>
            </h3>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Nosso compromisso é continuar impulsionando o crescimento econômico de Moçambique 
              através de soluções logísticas inovadoras e sustentáveis. Até 2030, pretendemos 
              consolidar nossa posição como líder regional em logística integrada, expandindo 
              nossa atuação para novos mercados e contribuindo para a transformação digital 
              do setor logístico africano.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { goal: "Expansão Regional", target: "5 países" },
                { goal: "Digitalização", target: "100%" },
                { goal: "Sustentabilidade", target: "Carbono neutro" },
                { goal: "Capacitação", target: "1000+ profissionais" }
              ].map((future, index) => (
                <div 
                  key={index} 
                  className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 text-center border border-slate-700/50"
                >
                  <div className="text-sm text-slate-400 mb-1">{future.goal}</div>
                  <div className="text-lg font-bold text-white">{future.target}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-16 text-center">
        <h3 className="text-2xl font-bold text-white mb-6">
          Faça parte desta transformação
        </h3>
        <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
          Junte-se às centenas de empresas que já transformaram suas operações logísticas 
          com a ADM e experimente o impacto positivo em seus resultados.
        </p>
        <button
          onClick={() => {
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 font-medium text-lg shadow-lg hover:shadow-xl hover:-translate-y-1"
        >
          Quero Fazer Parte
        </button>
      </div>
    </section>
  );
}