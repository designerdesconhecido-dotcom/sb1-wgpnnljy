import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Como funciona o Protocolo Afiliada?',
      answer: 'É um método passo a passo que te ensina desde o cadastro nos programas de afiliados até as estratégias de divulgação e escala. Você recebe criativos prontos, roteiros, títulos e todo suporte necessário para começar do zero.'
    },
    {
      question: 'Em quanto tempo terei resultados?',
      answer: 'Isso varia de pessoa para pessoa, mas muitas alunas conseguem fazer a primeira venda entre 10 a 30 dias aplicando o método com consistência. O importante é seguir o passo a passo e dedicar pelo menos 1 hora por dia.'
    },
    {
      question: 'Preciso aparecer ou mostrar meu rosto?',
      answer: 'NÃO! Todo o método foi pensado para funcionar sem você precisar aparecer. Você pode trabalhar nos bastidores, mantendo sua privacidade totalmente preservada.'
    },
    {
      question: 'Tenho pouco tempo livre, ainda assim funciona?',
      answer: 'SIM! O protocolo foi criado justamente para quem tem rotina corrida. Com apenas 1 hora por dia você consegue aplicar tudo o que eu ensino. Muitas alunas fazem isso nos intervalos ou à noite.'
    },
    {
      question: 'Sou totalmente iniciante, nunca trabalhei com internet. Consigo?',
      answer: 'Com certeza! O Protocolo Afiliada foi feito PARA iniciantes. Eu explico cada passo de forma simples, sem termos técnicos complicados. Se você sabe usar o celular e a internet, você consegue.'
    },
    {
      question: 'Já tentei trabalhar como afiliada antes e não deu certo. Vai funcionar dessa vez?',
      answer: 'Se não funcionou antes, provavelmente foi por falta de um método estruturado. Aqui você vai ter o passo a passo completo, criativos prontos, estratégias validadas e suporte. É totalmente diferente de tentar sozinha.'
    },
    {
      question: 'Preciso investir dinheiro em anúncios?',
      answer: 'NÃO! Todo o método funciona com tráfego orgânico (gratuito). Você não precisa gastar um centavo com anúncios. Eu te ensino estratégias para divulgar sem investir.'
    },
    {
      question: 'Como recebo o acesso ao conteúdo?',
      answer: 'Assim que o pagamento for confirmado, você recebe um e-mail automático com os dados de acesso à plataforma. O acesso é imediato e você pode começar a estudar na mesma hora!'
    },
    {
      question: 'Por quanto tempo tenho acesso ao conteúdo?',
      answer: 'Seu acesso é VITALÍCIO! Você paga uma única vez e tem acesso para sempre, incluindo todas as atualizações futuras que eu fizer no conteúdo.'
    },
    {
      question: 'E se eu não gostar ou não funcionar para mim?',
      answer: 'Você tem 7 dias de garantia incondicional. Se por qualquer motivo você não ficar satisfeita, basta enviar um e-mail e eu devolvo 100% do seu dinheiro, sem perguntas ou burocracia.'
    },
    {
      question: 'Vou receber certificado?',
      answer: 'O foco do Protocolo Afiliada não é em certificado, mas sim em RESULTADO. Queremos que você aprenda, aplique e comece a receber comissões. Esse é o melhor certificado!'
    },
    {
      question: 'Funciona para qualquer nicho?',
      answer: 'SIM! O método funciona para diversos nichos. Dentro do conteúdo eu te ensino como escolher os melhores produtos para o seu perfil e como adaptar as estratégias para diferentes mercados.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          Dúvidas Frequentes
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Separei as perguntas mais comuns para você tomar sua decisão com segurança
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:border-rose-300 transition-colors duration-200"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-rose-50 transition-colors duration-200"
              >
                <span className="font-bold text-gray-900 text-lg pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-rose-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-rose-600 text-white rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Ainda tem dúvidas?</h3>
          <p className="text-lg opacity-95 mb-4">
            Entre em contato através do nosso suporte e vamos te ajudar!
          </p>
          <p className="text-sm opacity-90">
            Resposta em até 24 horas úteis
          </p>
        </div>
      </div>
    </section>
  );
}
