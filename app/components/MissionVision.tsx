// app/components/MissionVision.tsx
import { Target, Globe, Rocket, Eye, TrendingUp, Users } from 'lucide-react';

export default function MissionVision() {
  return (
    <div id="mission-vision" className="mb-20 scroll-mt-20">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center gap-3 p-4 bg-gradient-to-br from-blue-900/80 to-sky-900/80 rounded-2xl mb-6 border border-blue-700/30 shadow-lg">
          <Target className="w-8 h-8 text-blue-300" />
          <Globe className="w-8 h-8 text-sky-300" />
        </div>
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
            🎯 Missão & 🌍 Visão
          </span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-sky-500 to-blue-500 mx-auto rounded-full mb-4"></div>
        <p className="text-slate-300 max-w-2xl mx-auto">
          Nosso propósito e aspiração para transformar a logística em Moçambique
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Missão */}
        <div className="relative group">
          {/* Decorative elements */}
          <div className="absolute -top-4 -left-4 w-20 h-20 bg-blue-600/10 rounded-full blur-xl"></div>
          <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-sky-500/10 rounded-full blur-xl"></div>
          
          <section className="glass-card rounded-2xl p-8 border border-blue-700/30 h-full relative overflow-hidden">
            {/* Header */}
            <div className="flex items-center mb-8">
              <div className="p-4 bg-gradient-to-br from-blue-900/80 to-blue-800/80 rounded-xl mr-4 border border-blue-700/30 shadow-lg">
                <Target className="w-10 h-10 text-blue-300" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">🎯 Missão</h3>
                <p className="text-sm text-blue-300 mt-1">Nosso propósito diário</p>
              </div>
            </div>

            {/* Content */}
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Entregar 
              <span className="text-blue-300 font-medium"> soluções logísticas</span> com 
              <span className="text-green-300 font-medium"> excelência operacional</span>, 
              <span className="text-yellow-300 font-medium"> agilidade</span> e 
              <span className="text-red-300 font-medium"> segurança</span>, 
              agregando valor aos produtos e serviços dos nossos clientes. 
              Por meio de 
              <span className="text-purple-300 font-medium"> inovação contínua</span> e 
              <span className="text-cyan-300 font-medium"> colaboração estratégica</span>, 
              buscamos otimizar cadeias logísticas, fortalecer negócios e 
              impulsionar o 
              <span className="text-green-400 font-medium"> crescimento econômico</span>.
            </p>

            {/* Destaques da Missão */}
            <div className="mt-8 pt-8 border-t border-slate-700/50">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Rocket className="w-5 h-5 text-blue-300" />
                Pilares da Nossa Missão
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { text: "Excelência", color: "bg-blue-900/50 text-blue-300" },
                  { text: "Inovação", color: "bg-sky-900/50 text-sky-300" },
                  { text: "Segurança", color: "bg-emerald-900/50 text-emerald-300" },
                  { text: "Colaboração", color: "bg-indigo-900/50 text-indigo-300" }
                ].map((item, index) => (
                  <div 
                    key={index} 
                    className={`${item.color} p-3 rounded-lg text-center font-medium border border-slate-700/30`}
                  >
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Visão */}
        <div className="relative group">
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-20 h-20 bg-sky-600/10 rounded-full blur-xl"></div>
          <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-500/10 rounded-full blur-xl"></div>
          
          <section className="glass-card rounded-2xl p-8 border border-sky-700/30 h-full relative overflow-hidden">
            {/* Header */}
            <div className="flex items-center mb-8">
              <div className="p-4 bg-gradient-to-br from-sky-900/80 to-blue-900/80 rounded-xl mr-4 border border-sky-700/30 shadow-lg">
                <Globe className="w-10 h-10 text-sky-300" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">🌍 Visão</h3>
                <p className="text-sm text-sky-300 mt-1">Onde queremos chegar</p>
              </div>
            </div>

            {/* Content */}
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Ser reconhecida como uma 
              <span className="text-blue-300 font-medium"> referência em logística integrada</span>, 
              conectando empresas aos seus mercados com soluções 
              <span className="text-green-300 font-medium"> eficazes</span>, 
              <span className="text-purple-300 font-medium"> inovadoras</span> e 
              <span className="text-cyan-300 font-medium"> sustentáveis</span>. 
              Nosso objetivo é consolidar a ADM como 
              <span className="text-yellow-300 font-medium"> parceira estratégica</span> no cenário 
              nacional e internacional, contribuindo para o desenvolvimento de 
              <span className="text-blue-400 font-medium"> cadeias logísticas</span> mais 
              <span className="text-green-400 font-medium"> inteligentes</span> e 
              <span className="text-red-400 font-medium"> resilientes</span>.
            </p>

            {/* Destaques da Visão */}
            <div className="mt-8 pt-8 border-t border-slate-700/50">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-sky-300" />
                Nossa Aspiração
              </h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sky-900/30 rounded-lg">
                    <TrendingUp className="w-4 h-4 text-sky-300" />
                  </div>
                  <p className="text-slate-300">
                    <span className="text-white font-medium">Liderança</span> no setor logístico regional
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-900/30 rounded-lg">
                    <Users className="w-4 h-4 text-blue-300" />
                  </div>
                  <p className="text-slate-300">
                    <span className="text-white font-medium">Parceira preferida</span> de empresas nacionais e internacionais
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-900/30 rounded-lg">
                    <Globe className="w-4 h-4 text-emerald-300" />
                  </div>
                  <p className="text-slate-300">
                    <span className="text-white font-medium">Sustentabilidade</span> como pilar operacional
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Conector entre Missão e Visão */}
      <div className="relative mt-12">
        <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-sky-500/50 to-blue-500/50"></div>
        <div className="relative z-10 bg-gradient-to-r from-blue-900/30 via-sky-900/30 to-blue-900/30 rounded-2xl p-8 border border-slate-700/50 mx-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-blue-300 to-sky-300 bg-clip-text text-transparent">
                Missão + Visão = Resultados
              </span>
            </h3>
            <p className="text-slate-300 max-w-3xl mx-auto">
              Nossa missão direciona nossas ações diárias, enquanto nossa visão nos 
              inspira a alcançar novos horizontes. Juntas, elas formam o alicerce 
              para entregar resultados excepcionais aos nossos clientes e contribuir 
              para o desenvolvimento econômico de Moçambique.
            </p>
          </div>
        </div>
      </div>

      {/* Timeline de Impacto */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold text-white mb-8 text-center">
          <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
            Impacto Esperado
          </span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              title: "Curto Prazo", 
              items: [
                "Otimização de processos",
                "Satisfação do cliente",
                "Crescimento sustentável"
              ],
              color: "from-blue-600 to-blue-700"
            },
            { 
              title: "Médio Prazo", 
              items: [
                "Expansão regional",
                "Inovação tecnológica",
                "Parcerias estratégicas"
              ],
              color: "from-sky-600 to-sky-700"
            },
            { 
              title: "Longo Prazo", 
              items: [
                "Liderança de mercado",
                "Sustentabilidade",
                "Legado logístico"
              ],
              color: "from-blue-700 to-indigo-700"
            }
          ].map((period, index) => (
            <div 
              key={index} 
              className={`bg-gradient-to-br ${period.color} rounded-xl p-6 border border-slate-700/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
            >
              <h4 className="text-xl font-bold text-white mb-4">{period.title}</h4>
              <ul className="space-y-3">
                {period.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center text-slate-100">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}