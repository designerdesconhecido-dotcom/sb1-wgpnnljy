import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    pricingSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-rose-50 via-white to-amber-50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,207,232,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(252,211,77,0.2),transparent_50%)]"></div>

      <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-24">
        <div className="bg-rose-600 text-white text-center py-3 px-6 rounded-full inline-block mb-8 font-semibold text-sm sm:text-base shadow-lg animate-pulse">
          ⚠️ ATENÇÃO: O valor do Protocolo Afiliada vai aumentar em breve!
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 text-center leading-tight mb-6">
          Descubra Como Lucrar com<br />
          <span className="text-rose-600">Marketing de Afiliados</span><br />
          Mesmo Começando do Zero
        </h1>

        <p className="text-xl sm:text-2xl text-gray-700 text-center mb-12 max-w-3xl mx-auto font-light">
          O método validado que já transformou iniciantes em afiliadoras de sucesso
        </p>

        <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 max-w-2xl mx-auto mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Com o Protocolo Afiliada você vai:
          </h3>

          <div className="space-y-4 mb-8">
            {[
              'Começar do ZERO, mesmo sem experiência',
              'Trabalhar SEM precisar aparecer',
              'Vender mesmo com ZERO seguidores',
              'Usar apenas o seu celular',
              'Aplicar apenas 1 hora por dia',
              'Receber suas primeiras comissões em dias'
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-800 text-lg font-medium">{item}</p>
              </div>
            ))}
          </div>

          <button
            onClick={scrollToPricing}
            className="w-full bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-xl py-5 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 animate-pulse"
          >
            QUERO COMEÇAR A LUCRAR AGORA!
          </button>

          <p className="text-center text-sm text-gray-500 mt-4">
            ✓ Acesso imediato após confirmação do pagamento
          </p>
        </div>

        <div className="text-center">
          <ChevronDown className="w-8 h-8 text-gray-400 mx-auto animate-bounce" />
        </div>
      </div>
    </section>
  );
}
