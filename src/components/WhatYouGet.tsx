import { Gift } from 'lucide-react';

export default function WhatYouGet() {
  const items = [
    {
      title: 'Criativos Validados Prontos',
      description: 'Templates de imagens e vídeos que já geraram vendas, prontos para você usar com seus links de afiliada',
      value: 'R$ 297'
    },
    {
      title: 'Checklist de Achadinhos Lucrativos',
      description: 'Minha lista pessoal com nichos, produtos e categorias que mais convertem no marketing de afiliados',
      value: 'R$ 147'
    },
    {
      title: 'Títulos e Legendas Prontas',
      description: 'Banco com mais de 100 títulos e legendas que chamam atenção e geram cliques, editáveis para seu nicho',
      value: 'R$ 197'
    },
    {
      title: 'Mini-Roteiros para Vídeos',
      description: 'Scripts prontos para você gravar vídeos curtos (sem aparecer) que vendem de forma natural',
      value: 'R$ 167'
    },
    {
      title: 'Canal Exclusivo de Atualizações',
      description: 'Acesso ao canal privado com atualizações semanais, novas estratégias e tendências do mercado',
      value: 'R$ 247'
    },
    {
      title: 'Suporte Direto',
      description: 'Tire suas dúvidas diretamente através do canal de suporte e acelere seus resultados',
      value: 'R$ 497'
    },
    {
      title: 'Grupo VIP no Telegram',
      description: 'Comunidade exclusiva de alunas para trocar experiências, fazer networking e celebrar conquistas',
      value: 'R$ 197'
    },
    {
      title: 'Planilha de Controle de Comissões',
      description: 'Sistema simples para organizar seus links, acompanhar vendas e calcular seus ganhos mensais',
      value: 'R$ 97'
    }
  ];

  const totalValue = items.reduce((sum, item) => {
    return sum + parseInt(item.value.replace('R$ ', ''));
  }, 0);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <Gift className="w-16 h-16 text-rose-600 mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            O Que Você Vai Receber
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Um pacote completo para você começar hoje mesmo, sem precisar criar nada do zero
          </p>
        </div>

        <div className="space-y-4 mb-12">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 flex items-start gap-6"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                  {index + 1}
                </div>
              </div>

              <div className="flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>

              <div className="flex-shrink-0 text-right">
                <p className="text-sm text-gray-500 mb-1">Valor individual</p>
                <p className="text-xl font-bold text-rose-600">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-2xl p-8 sm:p-12 text-center">
          <p className="text-lg sm:text-xl mb-2 opacity-90">Valor total de tudo que você vai receber:</p>
          <p className="text-5xl sm:text-6xl font-bold mb-4">R$ {totalValue.toLocaleString('pt-BR')}</p>
          <p className="text-xl opacity-95">
            Mas você não vai pagar isso... Continue lendo!
          </p>
        </div>
      </div>
    </section>
  );
}
