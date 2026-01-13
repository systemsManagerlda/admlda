// app/components/Values.tsx
import { Heart, Shield, Target, Users, RefreshCw, FileText, Sparkles, Star } from 'lucide-react';

const values = [
  { 
    icon: "🤝", 
    title: "Parceria", 
    description: "Colaboração mútua para alcançar objetivos comuns",
    color: "from-blue-600 to-blue-700",
    iconBg: "bg-blue-900/50",
    iconColor: "text-blue-300",
    details: [
      "Trabalho em equipe",
      "Confiança mútua",
      "Sucesso compartilhado"
    ]
  },
  { 
    icon: "😊", 
    title: "Cortesia", 
    description: "Respeito e educação em todas as interações",
    color: "from-emerald-600 to-emerald-700",
    iconBg: "bg-emerald-900/50",
    iconColor: "text-emerald-300",
    details: [
      "Atendimento humanizado",
      "Respeito profissional",
      "Comunicação cordial"
    ]
  },
  { 
    icon: "🧭", 
    title: "Honestidade e Integridade", 
    description: "Transparência e ética em todas as ações",
    color: "from-indigo-600 to-indigo-700",
    iconBg: "bg-indigo-900/50",
    iconColor: "text-indigo-300",
    details: [
      "Conduta ética",
      "Transparência total",
      "Credibilidade"
    ]
  },
  { 
    icon: "📑", 
    title: "Clareza nos Processos", 
    description: "Comunicação objetiva e processos bem definidos",
    color: "from-amber-600 to-amber-700",
    iconBg: "bg-amber-900/50",
    iconColor: "text-amber-300",
    details: [
      "Documentação clara",
      "Comunicação direta",
      "Processos otimizados"
    ]
  },
  { 
    icon: "🎯", 
    title: "Compromisso com o Cliente", 
    description: "Dedicação total à satisfação e sucesso do cliente",
    color: "from-rose-600 to-rose-700",
    iconBg: "bg-rose-900/50",
    iconColor: "text-rose-300",
    details: [
      "Foco no cliente",
      "Solução de problemas",
      "Relacionamento duradouro"
    ]
  },
  { 
    icon: "🔄", 
    title: "Adaptabilidade", 
    description: "Flexibilidade para atender às mudanças do mercado",
    color: "from-cyan-600 to-cyan-700",
    iconBg: "bg-cyan-900/50",
    iconColor: "text-cyan-300",
    details: [
      "Resiliência",
      "Inovação constante",
      "Flexibilidade"
    ]
  }
];

export default function Values() {
  return (
    <section id="values" className="mb-20 scroll-mt-20">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="relative inline-block mb-6">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-xl"></div>
          <div className="relative p-4 bg-gradient-to-br from-blue-900/80 to-purple-900/80 rounded-2xl border border-blue-700/30 shadow-lg">
            <Heart className="w-10 h-10 text-rose-300" />
          </div>
        </div>
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            💡 Valores Corporativos
          </span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full mb-4"></div>
        <p className="text-slate-300 max-w-2xl mx-auto">
          Os princípios que guiam cada ação e decisão na ADM
        </p>
      </div>

      {/* Main Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {values.map((value, index) => (
          <div 
            key={index} 
            className="group relative"
          >
            {/* Background Glow Effect */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${value.color} rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>
            
            {/* Value Card */}
            <div className="relative glass-card rounded-xl p-6 border border-slate-700/50 h-full hover:border-slate-600/70 transition-all duration-300 hover:-translate-y-1">
              {/* Icon and Title */}
              <div className="flex items-start mb-4">
                <div className={`p-3 ${value.iconBg} rounded-xl mr-4 border border-slate-700/50`}>
                  <span className={`text-3xl ${value.iconColor}`}>{value.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">{value.title}</h3>
                  <p className="text-sm text-slate-400">{value.description}</p>
                </div>
              </div>

              {/* Details List */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Pilares deste valor
                </h4>
                <ul className="space-y-2">
                  {value.details.map((detail, detailIndex) => (
                    <li 
                      key={detailIndex} 
                      className="flex items-center text-sm text-slate-300"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mr-3"></div>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tag */}
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${value.color} text-white`}>
                  Valor Fundamental
                </span>
                <div className="text-slate-500 group-hover:text-slate-300 transition-colors">
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Values in Practice Section */}
      <div className="glass-card rounded-2xl p-8 border border-slate-700/50 mb-12">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-300 bg-clip-text text-transparent">
              Valores em Prática
            </span>
          </h3>
          <p className="text-slate-300 max-w-3xl mx-auto">
            Como aplicamos nossos valores no dia a dia para entregar excelência
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Shield className="w-8 h-8 text-blue-300" />,
              title: "Integridade Garantida",
              description: "Todos os processos são auditados e transparentes",
              gradient: "from-blue-600 to-blue-700"
            },
            {
              icon: <Users className="w-8 h-8 text-emerald-300" />,
              title: "Parcerias Sólidas",
              description: "Construímos relações duradouras com clientes",
              gradient: "from-emerald-600 to-emerald-700"
            },
            {
              icon: <Target className="w-8 h-8 text-rose-300" />,
              title: "Foco no Cliente",
              description: "Soluções personalizadas para cada necessidade",
              gradient: "from-rose-600 to-rose-700"
            }
          ].map((practice, index) => (
            <div 
              key={index} 
              className={`bg-gradient-to-br ${practice.gradient} rounded-xl p-6 border border-slate-700/50 hover:border-white/20 transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-white/10 rounded-lg mr-4">
                  {practice.icon}
                </div>
                <h4 className="text-lg font-bold text-white">{practice.title}</h4>
              </div>
              <p className="text-slate-100">{practice.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cultural Pillars */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-white mb-8 text-center">
          <span className="bg-gradient-to-r from-blue-400 to-purple-300 bg-clip-text text-transparent">
            Pilares da Cultura ADM
          </span>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "🏆", text: "Excelência", subtext: "Padrões elevados" },
            { icon: "💡", text: "Inovação", subtext: "Melhoria contínua" },
            { icon: "🤲", text: "Transparência", subtext: "Comunicação clara" },
            { icon: "🌱", text: "Crescimento", subtext: "Desenvolvimento contínuo" }
          ].map((pillar, index) => (
            <div 
              key={index} 
              className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 text-center border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-3xl mb-3">{pillar.icon}</div>
              <h4 className="text-lg font-bold text-white mb-1">{pillar.text}</h4>
              <p className="text-sm text-slate-400">{pillar.subtext}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quote Section */}
      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-r from-blue-900/10 via-purple-900/10 to-pink-900/10 rounded-2xl blur-xl"></div>
        <div className="relative glass-card rounded-2xl p-8 md:p-12 border border-slate-700/50">
          <div className="text-center max-w-3xl mx-auto">
            <RefreshCw className="w-12 h-12 text-blue-300 mx-auto mb-6" />
            <blockquote className="text-2xl font-semibold text-white mb-6 leading-relaxed">
              &quot;Nossos valores não são apenas palavras em uma parede, são o DNA da nossa empresa. 
              Guiam cada decisão, cada ação e cada relação que construímos.&quot;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <FileText className="w-5 h-5 text-slate-400" />
              <p className="text-slate-400 font-medium">Código de Conduta ADM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}