export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">PROTOCOLO AFILIADA</h3>
          <p className="text-gray-400">Seu caminho para lucrar com marketing de afiliados</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="text-center">
            <h4 className="font-bold text-white mb-3">Institucional</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-rose-400 transition-colors">
                  Sobre o Método
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div className="text-center">
            <h4 className="font-bold text-white mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-rose-400 transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-colors">
                  Política de Reembolso
                </a>
              </li>
            </ul>
          </div>

          <div className="text-center">
            <h4 className="font-bold text-white mb-3">Suporte</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-rose-400 transition-colors">
                  Central de Ajuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-colors">
                  Falar com Suporte
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-sm mb-2">
            CNPJ: 12.345.678/0001-90 | Protocolo Afiliada Digital LTDA
          </p>
          <p className="text-sm mb-4 text-gray-500">
            Rua das Flores, 123 - Centro - São Paulo, SP - CEP: 01234-567
          </p>
          <p className="text-xs text-gray-500 max-w-3xl mx-auto mb-4">
            Este site não é afiliado ao Facebook, Instagram, TikTok ou qualquer outra rede social.
            Depois que você sair do Facebook, Instagram ou TikTok, a responsabilidade não é deles
            e sim do nosso site. Fazemos todos os esforços para indicar claramente e mostrar todas as
            provas do produto e usamos resultados reais. Nós não vendemos o seu e-mail ou qualquer
            informação para terceiros. Jamais fazemos nenhum tipo de spam.
          </p>
          <p className="text-sm">
            © {currentYear} Protocolo Afiliada. Todos os direitos reservados.
          </p>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-4 bg-gray-800 rounded-full px-6 py-3">
            <span className="text-sm">Pagamento 100% seguro</span>
            <div className="flex gap-2">
              <div className="w-8 h-5 bg-gray-700 rounded"></div>
              <div className="w-8 h-5 bg-gray-700 rounded"></div>
              <div className="w-8 h-5 bg-gray-700 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
