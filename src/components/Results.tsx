import { Trophy, Star, TrendingUp, Award } from 'lucide-react';

export default function Results() {
  const achievements = [
    {
      icon: Trophy,
      number: '500+',
      label: 'Alunas Ativas'
    },
    {
      icon: Star,
      number: '4.9/5',
      label: 'Avaliação Média'
    },
    {
      icon: TrendingUp,
      number: '87%',
      label: 'Taxa de Sucesso'
    },
    {
      icon: Award,
      number: '1000+',
      label: 'Vendas Geradas'
    }
  ];

  const stories = [
    {
      name: 'Marina F.',
      achievement: 'Primeira venda em 10 dias',
      story: 'Estava desempregada e sem saber o que fazer. Investi no Protocolo e em 10 dias fiz minha primeira venda. Hoje já tenho uma rotina estabelecida!'
    },
    {
      name: 'Luciana B.',
      achievement: 'Saiu do zero para renda extra fixa',
      story: 'Nunca tinha trabalhado com internet. Com o método consegui criar uma renda extra que paga minhas contas mensais. Mudou minha vida!'
    },
    {
      name: 'Renata S.',
      achievement: 'Múltiplas comissões por semana',
      story: 'Aplico 1 hora por dia depois que as crianças dormem. Já estou recebendo comissões todas as semanas. Gratidão por esse método!'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          Quadro de Conquistas das Alunas
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Números reais de quem está aplicando o Protocolo Afiliada todos os dias
        </p>

        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 text-center hover:scale-105 transition-transform duration-300"
              >
                <Icon className="w-12 h-12 text-rose-600 mx-auto mb-4" />
                <p className="text-4xl font-bold text-gray-900 mb-2">{achievement.number}</p>
                <p className="text-gray-600 font-medium">{achievement.label}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-rose-50 to-amber-50 rounded-2xl p-8 sm:p-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
            Histórias Reais de Transformação
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-400 flex items-center justify-center text-white font-bold text-lg">
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{story.name}</p>
                    <p className="text-xs text-rose-600 font-semibold">{story.achievement}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm italic">
                  "{story.story}"
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-rose-600 text-white rounded-2xl px-8 py-6">
            <p className="text-xl sm:text-2xl font-bold">
              Você pode ser a próxima história de sucesso! 🎉
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
