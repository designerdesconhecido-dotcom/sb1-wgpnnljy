import { Check, Lock } from 'lucide-react';

export default function Pricing() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          Investimento Especial de Lançamento
        </h2>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Por tempo limitado, você pode começar sua jornada com um valor promocional
        </p>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-rose-500 relative">
          <div className="absolute top-0 left-0 right-0 bg-rose-600 text-white text-center py-2 font-bold text-sm">
            🔥 OFERTA DE LANÇAMENTO - VAGAS LIMITADAS
          </div>

          <div className="pt-12 p-8 sm:p-12">
            <div className="text-center mb-8">
              <p className="text-gray-600 text-lg mb-2">De:</p>
              <p className="text-3xl text-gray-400 line-through mb-4">R$ 997,00</p>

              <p className="text-gray-900 text-lg font-semibold mb-2">Por apenas:</p>
              <div className="mb-6">
                <span className="text-6xl font-bold text-rose-600">R$ 197</span>
                <span className="text-2xl text-gray-600">,00</span>
              </div>

              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 mb-6">
                <p className="text-green-800 font-semibold text-lg">
                  Ou 12x de <span className="text-2xl font-bold">R$ 19,70</span>
                </p>
                <p className="text-green-600 text-sm">no cartão de crédito</p>
              </div>

              <div className="space-y-3 mb-8">
                {[
                  'Acesso IMEDIATO após confirmação do pagamento',
                  'Todo o conteúdo + TODOS os bônus inclusos',
                  'Atualizações GRATUITAS para sempre',
                  'Acesso VITALÍCIO à plataforma',
                  'Suporte direto comigo',
                  'Grupo VIP no Telegram'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 justify-start max-w-md mx-auto">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <p className="text-left text-gray-700 font-medium">{item}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={scrollToTop}
                className="w-full bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-2xl py-6 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 mb-4"
              >
                QUERO COMEÇAR A LUCRAR AGORA!
              </button>

              <div className="flex items-center justify-center gap-2 text-gray-600 mb-6">
                <Lock className="w-4 h-4" />
                <p className="text-sm">Pagamento 100% seguro e criptografado</p>
              </div>

              <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-6">
                <p className="text-amber-900 font-bold text-lg mb-2">
                  ⚠️ ATENÇÃO: Esse valor é promocional!
                </p>
                <p className="text-amber-800">
                  Assim que atingirmos o limite de vagas, o preço volta para R$ 997,00.
                  Garanta sua vaga com desconto AGORA!
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-4xl mb-3">🎯</div>
            <p className="font-bold text-gray-900 mb-1">Conteúdo Direto</p>
            <p className="text-sm text-gray-600">Sem enrolação, só o que funciona</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-4xl mb-3">⚡</div>
            <p className="font-bold text-gray-900 mb-1">Resultados Rápidos</p>
            <p className="text-sm text-gray-600">Primeiras ações em 24h</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-4xl mb-3">💰</div>
            <p className="font-bold text-gray-900 mb-1">Investimento Baixo</p>
            <p className="text-sm text-gray-600">Menos de R$ 20 no cartão</p>
          </div>
        </div>
      </div>
    </section>
  );
}
