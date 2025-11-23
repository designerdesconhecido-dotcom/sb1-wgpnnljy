export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
          Quem Recomenda o Protocolo Afiliada
        </h2>

        <div className="bg-gradient-to-br from-rose-50 to-white rounded-2xl shadow-xl p-8 sm:p-12">
          <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                <span className="text-6xl text-white font-bold">P</span>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Olá, eu sou a Paula!
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Eu <strong>não sou a criadora</strong> desse método. Sou apenas uma pessoa comum
                que descobriu o Protocolo Afiliada, testou, validou e viu que realmente funciona.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Decidi compartilhar porque acredito que <strong>toda mulher merece ter sua independência financeira</strong>,
                sem precisar depender de ninguém, sem precisar largar a família ou trabalhar 12 horas por dia.
              </p>
            </div>
          </div>

          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              Quando conheci o marketing de afiliados, tentei sozinha e <strong>não consegui</strong>.
              Ficava perdida, sem saber por onde começar, qual produto divulgar, como criar conteúdo...
            </p>

            <p>
              Foi quando encontrei esse protocolo. Tudo mudou. Era <strong>simples, direto e funcionava</strong>.
              Comecei a ver resultados em poucos dias e pensei: "Se funcionou comigo, pode funcionar
              com outras mulheres também".
            </p>

            <p>
              Meu objetivo aqui é <strong>te ajudar a começar do jeito certo</strong>, sem perder tempo,
              sem cometer os erros que eu cometi. Quero que você tenha acesso ao mesmo método que me ajudou.
            </p>

            <p className="font-semibold text-rose-700">
              Não prometo riqueza da noite para o dia. Prometo um método real, testado e que funciona
              se você aplicar com consistência. 💪
            </p>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-rose-50 rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">🎯</div>
            <p className="font-bold text-gray-900 mb-2">Autenticidade</p>
            <p className="text-sm text-gray-600">Sem falsas promessas, apenas a verdade</p>
          </div>
          <div className="bg-rose-50 rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">💝</div>
            <p className="font-bold text-gray-900 mb-2">Empatia</p>
            <p className="text-sm text-gray-600">Eu sei como é estar começando do zero</p>
          </div>
          <div className="bg-rose-50 rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">✨</div>
            <p className="font-bold text-gray-900 mb-2">Resultado</p>
            <p className="text-sm text-gray-600">Foco total em te fazer ter sucesso</p>
          </div>
        </div>
      </div>
    </section>
  );
}
