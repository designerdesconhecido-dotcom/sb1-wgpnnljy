import { Sparkles } from 'lucide-react';

export default function Bonuses() {
  const bonuses = [
    {
      title: 'BÔNUS #1: Pacote de Criativos Sazonais',
      description: 'Criativos exclusivos para datas comemorativas (Dia das Mães, Black Friday, Natal, etc.) que aumentam suas vendas nos períodos de pico',
      value: 'R$ 197'
    },
    {
      title: 'BÔNUS #2: Guia de IA para Afiliadoras',
      description: 'Como usar inteligência artificial (ChatGPT e outras) para criar legendas, títulos e até ideias de conteúdo em segundos',
      value: 'R$ 247'
    },
    {
      title: 'BÔNUS #3: Planejamento 0 aos 3k/mês',
      description: 'Roadmap completo mês a mês mostrando exatamente o que fazer para evoluir do zero até 3 mil reais mensais',
      value: 'R$ 297'
    },
    {
      title: 'BÔNUS #4: Biblioteca de Títulos de Conversão',
      description: 'Mais de 200 títulos testados e aprovados organizados por nicho e tipo de produto para você nunca ficar sem ideia',
      value: 'R$ 167'
    },
    {
      title: 'BÔNUS #5: Suporte Prioritário por 30 Dias',
      description: 'Suas dúvidas respondidas com prioridade máxima durante o primeiro mês, garantindo que você não trave em nenhuma etapa',
      value: 'R$ 397'
    },
    {
      title: 'BÔNUS #6: Estratégias Avançadas de Orgânico',
      description: 'Técnicas poderosas para viralizar conteúdos no Instagram, TikTok e Pinterest sem gastar um centavo com anúncios',
      value: 'R$ 347'
    }
  ];

  const totalBonusValue = bonuses.reduce((sum, bonus) => {
    return sum + parseInt(bonus.value.replace('R$ ', ''));
  }, 0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <Sparkles className="w-16 h-16 text-amber-500 mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Bônus Exclusivos Para Quem Entrar Hoje
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Além de todo o conteúdo principal, você também vai receber esses presentes especiais
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {bonuses.map((bonus, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-amber-50 to-white border-2 border-amber-200 rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                {bonus.value}
              </div>

              <div className="mb-4">
                <div className="inline-block bg-amber-500 text-white px-4 py-1 rounded-full text-sm font-bold mb-4">
                  BÔNUS #{index + 1}
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 pr-20">
                {bonus.title.replace(`BÔNUS #${index + 1}: `, '')}
              </h3>
              <p className="text-gray-600 leading-relaxed">{bonus.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-2xl p-8 text-center">
          <p className="text-xl mb-2 font-semibold">Valor total em bônus:</p>
          <p className="text-5xl font-bold mb-4">+ R$ {totalBonusValue.toLocaleString('pt-BR')}</p>
          <p className="text-lg opacity-95">
            Tudo isso é SEU quando você garantir sua vaga hoje!
          </p>
        </div>
      </div>
    </section>
  );
}
