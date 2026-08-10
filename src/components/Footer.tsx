import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#051122] text-slate-400 py-12 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-white/10">
          <div>
            <Link href="/" className="inline-block mb-6">
              <Image src="/logo.svg" alt="HIGGS Energia Solar" width={140} height={42} className="h-10 w-auto brightness-0 invert" />
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              Gere sua própria energia em casa com a HIGGS. Ajudamos famílias de Vitória e ES a reduzirem até 95% da conta de luz com projetos personalizados.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#economia" className="hover:text-higgs-amber transition-colors">Economia Residencial</Link></li>
              <li><Link href="#como-funciona" className="hover:text-higgs-amber transition-colors">Como Funciona</Link></li>
              <li><Link href="#simulador" className="hover:text-higgs-amber transition-colors">Simulador</Link></li>
              <li><Link href="#faq" className="hover:text-higgs-amber transition-colors">Perguntas Frequentes</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li>WhatsApp: (27) 99939-6090</li>
              <li>Vitória - ES e Região Metropolitana</li>
              <li>CNPJ: 00.000.000/0001-00</li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} HIGGS Energia Solar. Todos os direitos reservados.</p>
          <p className="mt-4 md:mt-0">Desenvolvido por Pietro Dev</p>
        </div>
      </div>
    </footer>
  );
}
