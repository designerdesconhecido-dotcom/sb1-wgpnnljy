export default function Testimonials() {
  const testimonials = [
    {
      name: 'Juliana M.',
      location: 'São Paulo - SP',
      text: 'Comecei sem saber nada, literalmente do zero. Em 15 dias fiz minha primeira venda! Hoje já são várias comissões por mês.',
      days: '15 dias no método'
    },
    {
      name: 'Carla S.',
      location: 'Rio de Janeiro - RJ',
      text: 'Trabalho o dia todo e só consigo aplicar à noite. Mesmo assim está funcionando! Meu celular virou minha fonte de renda extra.',
      days: '1 mês aplicando'
    },
    {
      name: 'Amanda P.',
      location: 'Belo Horizonte - MG',
      text: 'Eu tinha muito medo de aparecer. O melhor é que consigo fazer tudo nos bastidores. As vendas chegam sem eu mostrar meu rosto!',
      days: '3 semanas no método'
    },
    {
      name: 'Fernanda L.',
      location: 'Curitiba - PR',
      text: 'Tentei antes por conta própria e não deu certo. Com o protocolo, tudo ficou claro. Agora sei exatamente o que fazer a cada dia.',
      days: '2 meses no método'
    },
    {
      name: 'Bianca R.',
      location: 'Porto Alegre - RS',
      text: 'Não tinha seguidores, não tinha experiência. Segui o passo a passo e funcionou! As comissões começaram a cair na conta.',
      days: '20 dias aplicando'
    },
    {
      name: 'Priscila T.',
      location: 'Salvador - BA',
      text: 'Sou mãe e fico em casa com meus filhos. Aplico 1 hora por dia enquanto eles dormem. Já está fazendo diferença no orçamento!',
      days: '1 mês e meio'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          Veja o Que Nossas Alunas Estão Dizendo
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Resultados reais de pessoas comuns que decidiram começar
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-rose-50 to-white border-2 border-rose-100 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-400 flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="pt-4 border-t border-rose-200">
                <p className="text-sm font-semibold text-rose-600">
                  ⏱️ {testimonial.days}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">
            Você Pode Ser a Próxima!
          </h3>
          <p className="text-lg opacity-95">
            Todas essas alunas começaram exatamente onde você está agora: do zero.
          </p>
        </div>
      </div>
    </section>
  );
}
