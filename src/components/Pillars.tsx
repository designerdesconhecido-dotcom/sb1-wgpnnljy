import { Rocket, TrendingUp, BarChart3 } from 'lucide-react';

export default function Pillars() {
  const pillars = [
    {
      icon: Rocket,
      number: '01',
      title: 'ATIVAÇÃO',
      subtitle: 'Sua Entrada no Mundo dos Afiliados',
      description: 'Aprenda o passo a passo completo para se cadastrar nos melhores programas de afiliados, entender como funcionam as comissões, e fazer sua primeira configuração de forma profissional.',
      points: [
        'Como escolher os melhores programas',
        'Cadastro correto e validado',
        'Primeiros links de afiliada',
        'Organização desde o início'
      ]
    },
    {
      icon: TrendingUp,
      number: '02',
      title: 'TRÁFEGO',
      subtitle: 'Divulgação Estratégica Sem Investir',
      description: 'Descubra as melhores técnicas para atrair pessoas interessadas e gerar suas primeiras vendas, tudo de forma orgânica e sem gastar nada com anúncios.',
      points: [
        'Estratégias de tráfego gratuito',
        'Como criar conteúdo que converte',
        'Onde divulgar seus links',
        'Técnicas para alcançar o público certo'
      ]
    },
    {
      icon: BarChart3,
      number: '03',
      title: 'ESCALA',
      subtitle: 'Multiplicando Seus Resultados',
      description: 'Aprenda a otimizar seus processos, replicar o que funciona e aumentar suas comissões mês após mês com técnicas avançadas de repetição inteligente.',
      points: [
        'Como identificar o que vende mais',
        'Replicação de estratégias vencedoras',
        'Automação de processos simples',
        'Crescimento consistente e previsível'
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Os 3 Pilares do Protocolo Afiliada
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Um método estruturado em 3 etapas simples que vai te levar do zero às suas primeiras comissões
          </p>
        </div>

        <div className="space-y-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden"
              >
                <div className="md:flex">
                  <div className="md:w-2/5 bg-gradient-to-br from-rose-600 to-pink-600 p-8 sm:p-12 text-white flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-5xl sm:text-6xl font-bold opacity-50">{pillar.number}</span>
                      <Icon className="w-12 h-12 sm:w-16 sm:h-16" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-2">{pillar.title}</h3>
                    <p className="text-lg opacity-90">{pillar.subtitle}</p>
                  </div>

                  <div className="md:w-3/5 p-8 sm:p-12">
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                      {pillar.description}
                    </p>

                    <div className="space-y-3">
                      {pillar.points.map((point, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center mt-0.5">
                            <div className="w-2 h-2 rounded-full bg-rose-600"></div>
                          </div>
                          <p className="text-gray-800 font-medium">{point}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-amber-100 border-2 border-amber-400 rounded-xl p-6">
            <p className="text-lg font-semibold text-amber-900">
              ✨ Cada pilar foi testado e validado por dezenas de alunas que saíram do zero
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
