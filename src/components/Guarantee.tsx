import { Shield } from 'lucide-react';

export default function Guarantee() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-4 border-green-500 rounded-3xl p-8 sm:p-12">
          <div className="text-center mb-8">
            <Shield className="w-20 h-20 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Garantia Incondicional de 7 Dias
            </h2>
          </div>

          <div className="max-w-2xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Eu entendo que você pode estar com receio. É normal. Por isso, quero que você
              se sinta <strong>100% segura</strong> ao tomar essa decisão.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Você tem <strong className="text-green-600 text-xl">7 dias completos</strong> para
              acessar todo o conteúdo, aplicar o método, testar tudo o que eu ensino.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Se por qualquer motivo você achar que o Protocolo Afiliada não é para você,
              basta enviar um único e-mail e eu devolvo <strong>100% do seu investimento</strong>.
              Sem perguntas, sem burocracia, sem problemas.
            </p>

            <div className="bg-white border-2 border-green-300 rounded-xl p-6 mb-8">
              <p className="text-center text-xl font-bold text-green-800 mb-3">
                O risco é TODO MEU!
              </p>
              <p className="text-center text-gray-700">
                Ou você ama o conteúdo e começa a aplicar imediatamente,<br />
                ou você recebe seu dinheiro de volta. Simples assim.
              </p>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed text-center">
              Isso mostra que eu <strong>confio no método</strong> e sei que ele pode
              transformar sua relação com marketing de afiliados.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-2xl font-bold text-gray-900 mb-4">
            Você Tem TUDO a Ganhar e ZERO a Perder
          </p>
          <p className="text-lg text-gray-600">
            Invista em você hoje com total tranquilidade e segurança
          </p>
        </div>
      </div>
    </section>
  );
}
