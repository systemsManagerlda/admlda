// app/components/About.tsx
import { Ship, Building2, Users, Globe } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="mb-20 scroll-mt-20">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-blue-900/80 to-sky-900/80 rounded-2xl mb-6 border border-blue-700/30 shadow-lg">
          <Ship className="w-10 h-10 text-blue-300" />
        </div>
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
            🏢 Sobre a ADM
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-sky-400 mx-auto rounded-full"></div>
        <p className="mt-6 text-slate-300 max-w-2xl mx-auto">
          Conheça a empresa que transforma desafios logísticos em soluções eficientes
        </p>
      </div>
      
      <div className="glass-card rounded-2xl p-8 md:p-12 border border-slate-700/50 shadow-2xl">
        <div className="grid lg:grid-cols-3 gap-8 mb-10">
          {/* Card 1: Especialização */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-blue-900/30 rounded-lg mr-4">
                <Ship className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="text-xl font-bold text-white">Especialização</h3>
            </div>
            <p className="text-slate-300">
              <span className="text-blue-300 font-medium">Agenciamento de navios</span> e 
              <span className="text-sky-300 font-medium"> mercadorias em trânsito</span>, 
              com expertise comprovada no setor marítimo-logístico.
            </p>
          </div>

          {/* Card 2: Localização */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-blue-900/30 rounded-lg mr-4">
                <Building2 className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="text-xl font-bold text-white">Localização</h3>
            </div>
            <p className="text-slate-300">
              Com sede estratégica na <span className="text-blue-300 font-medium">província de Sofala</span>, 
              posicionamo-nos no coração das rotas logísticas de Moçambique.
            </p>
          </div>

          {/* Card 3: Atuação */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-blue-900/30 rounded-lg mr-4">
                <Globe className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="text-xl font-bold text-white">Atuação</h3>
            </div>
            <p className="text-slate-300">
              Atuamos como <span className="text-sky-300 font-medium">elo confiável</span> entre empresas 
              e mercados, conectando negócios nacional e internacionalmente.
            </p>
          </div>
        </div>

        {/* Texto principal */}
        <div className="space-y-6">
          <p className="text-lg text-slate-300 leading-relaxed">
            A <span className="text-blue-300 font-bold">ADM</span> é uma empresa moçambicana 
            especializada em 
            <span className="text-blue-300 font-medium"> agenciamento de navios</span> e 
            <span className="text-sky-300 font-medium"> mercadorias em trânsito</span>, 
            com sede na província de Sofala. Atuamos como 
            <span className="text-blue-300 font-medium"> elo confiável</span> entre empresas e mercados, 
            oferecendo 
            <span className="text-green-300 font-medium"> soluções logísticas</span> que garantem 
            <span className="text-yellow-300 font-medium"> eficiência</span>, 
            <span className="text-red-300 font-medium"> segurança</span> e 
            <span className="text-purple-300 font-medium"> agilidade</span>.
          </p>
          
          <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-900/20 to-sky-900/20 rounded-xl border border-blue-700/20">
            <Users className="w-6 h-6 text-blue-300" />
            <p className="text-slate-300">
              Nossas 
              <span className="text-blue-300 font-medium"> parcerias estratégicas</span>, 
              tanto no mercado nacional quanto internacional, refletem nosso compromisso com a 
              <span className="text-sky-300 font-medium"> qualidade dos serviços</span> e a 
              <span className="text-green-300 font-medium"> satisfação plena</span> dos clientes.
            </p>
          </div>
        </div>

        {/* Destaques */}
        <div className="mt-10 pt-8 border-t border-slate-700/50">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
              Diferenciais ADM
            </span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { text: "Experiência no mercado", color: "from-blue-500 to-blue-600" },
              { text: "Equipe especializada", color: "from-sky-500 to-sky-600" },
              { text: "Tecnologia de ponta", color: "from-blue-600 to-indigo-600" },
              { text: "Atendimento personalizado", color: "from-sky-600 to-cyan-600" }
            ].map((item, index) => (
              <div 
                key={index} 
                className={`bg-gradient-to-r ${item.color} text-white p-4 rounded-lg text-center font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
              >
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { value: "10+", label: "Anos de experiência", icon: "📅" },
          { value: "500+", label: "Clientes satisfeitos", icon: "😊" },
          { value: "50+", label: "Parcerias sólidas", icon: "🤝" },
          { value: "100%", label: "Comprometimento", icon: "🎯" }
        ].map((stat, index) => (
          <div 
            key={index} 
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 text-center border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-3xl font-bold text-white mb-2">
              <span className="gradient-text">{stat.value}</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl">{stat.icon}</span>
              <p className="text-slate-300 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}