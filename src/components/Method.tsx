export default function Method() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
          O Que é o Protocolo Afiliada?
        </h2>

        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 mb-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              O <strong className="text-rose-600">Protocolo Afiliada</strong> é um método prático e direto
              que ensina qualquer pessoa a começar no marketing de afiliados, mesmo sem experiência,
              sem precisar aparecer e sem ter seguidores.
            </p>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Descobri esse método depois de testar diversas estratégias, e decidi recomendar porque
              <strong> realmente funciona</strong>. Não é teoria, não é promessa vazia.
              É um passo a passo testado que já ajudou muitas pessoas a gerarem suas primeiras comissões.
            </p>

            <p className="text-gray-700 text-lg leading-relaxed">
              O melhor de tudo? É <strong>simples</strong>, <strong>leve</strong> e totalmente
              <strong> aplicável no dia a dia</strong>. Você não precisa largar seu trabalho,
              não precisa investir fortunas. Só precisa dedicar 1 hora por dia e seguir o protocolo.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { title: 'Simples', desc: 'Sem complicação ou termos técnicos difíceis' },
            { title: 'Prático', desc: 'Foco em ação, não em teoria sem fim' },
            { title: 'Para Iniciantes', desc: 'Feito para quem está começando do zero' },
            { title: 'Aplicável', desc: 'Você aplica hoje e já vê os primeiros passos' }
          ].map((item, index) => (
            <div key={index} className="text-center p-6 bg-rose-50 rounded-xl">
              <div className="w-16 h-16 bg-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">{index + 1}</span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
