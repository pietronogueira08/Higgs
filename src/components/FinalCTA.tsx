import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-higgs-navy py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-8 font-heading leading-tight">
            Pare de pagar contas caras de luz na sua casa. Comece a gerar sua própria energia hoje.
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Solicite seu estudo de viabilidade residencial gratuito para Vitória e Região Metropolitana em menos de 2 minutos.
          </p>
          <a
            href="https://wa.me/5527999396090?text=Olá!%20Gostaria%20de%20solicitar%20meu%20estudo%20residencial%20gratuito."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-higgs-amber hover:bg-higgs-amber-bright text-higgs-navy font-bold rounded-xl h-16 px-10 text-xl shadow-xl hover:shadow-higgs-amber/20 transition-all hover:-translate-y-1 group"
          >
            Solicitar Estudo Residencial Gratuito
            <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
