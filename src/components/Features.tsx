import { CheckCircle } from 'lucide-react';

export default function Features() {
  const features = [
    'Criativos prontos e validados que vendem',
    'Estratégia completa do zero aos primeiros resultados',
    'Como escalar de forma progressiva e inteligente',
    'Técnicas para achar produtos que pagam bem',
    'Formas de divulgar estrategicamente sem aparecer',
    'Como entender métricas básicas para otimizar',
    'Métodos para fazer vendas sem mostrar o rosto',
    'Organização profissional desde o primeiro dia',
    'Como criar senso de urgência nos seus conteúdos',
    'Estratégias de copy para chamar atenção',
    'Onde encontrar seu público ideal de forma gratuita',
    'Como se diferenciar de outras afiliadoras'
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          Tudo Que Você Vai Dominar
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Vantagens exclusivas que você terá acesso ao entrar no Protocolo Afiliada
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 rounded-lg hover:bg-rose-50 transition-colors duration-200"
            >
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
              <p className="text-gray-800 font-medium text-lg">{feature}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-amber-200 rounded-2xl p-8 text-center">
          <p className="text-xl font-bold text-gray-900 mb-2">
            E muito mais conteúdo exclusivo dentro da plataforma!
          </p>
          <p className="text-gray-700">
            Tudo pensado para você sair do zero e começar a gerar comissões o mais rápido possível.
          </p>
        </div>
      </div>
    </section>
  );
}
