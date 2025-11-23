import { Smartphone, Users, Video, Clock } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Smartphone,
      title: 'Só Precisa do Celular',
      description: 'Tudo feito pelo smartphone. Sem complicação, sem precisar de computador ou equipamentos caros.'
    },
    {
      icon: Users,
      title: 'Zero Seguidores? Sem Problema!',
      description: 'Você não precisa ter audiência. Vou te mostrar como vender mesmo sem nenhum seguidor.'
    },
    {
      icon: Video,
      title: 'Não Precisa Aparecer',
      description: 'Mantenha sua privacidade. Todo o método funciona sem você mostrar o rosto.'
    },
    {
      icon: Clock,
      title: 'Apenas 1 Hora Por Dia',
      description: 'Aplique no seu tempo livre. Perfeito para quem tem rotina corrida ou trabalha.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          Qualquer Pessoa Consegue Aplicar
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          O Protocolo Afiliada foi criado pensando em quem está começando do zero.
          Sem enrolação, sem necessidade de experiência.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-rose-50 to-amber-50 rounded-xl p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-14 h-14 bg-rose-600 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-700 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-rose-600 text-white rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Se inscrever no programa de afiliados é SIMPLES
          </h3>
          <p className="text-lg sm:text-xl opacity-95 max-w-2xl mx-auto">
            Você não precisa criar produtos, não precisa investir dinheiro,
            não precisa criar conteúdo complicado. Basta seguir o passo a passo
            que eu te ensino e começar a divulgar de forma estratégica.
          </p>
        </div>
      </div>
    </section>
  );
}
