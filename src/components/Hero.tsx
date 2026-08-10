"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Banknote } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-higgs-slate">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-higgs-amber/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-higgs-navy/5 blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Content Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-higgs-amber/30 text-higgs-navy text-sm font-semibold mb-6 shadow-sm">
              <span>🏠</span>
              <span>Energia Solar Residencial em Vitória e ES | Reduza até 95% na conta</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-higgs-navy leading-tight mb-6">
              Gere Sua Própria Energia em Casa e Troque Sua Conta de Luz por uma <span className="text-transparent bg-clip-text bg-gradient-to-r from-higgs-amber to-orange-500">Parcela Mínima</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Instale painéis solares na sua residência com <strong>25 Anos de Garantia de Eficiência</strong> e pague em até <strong>120x</strong> com parcelas menores do que a sua conta atual.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="#simulador"
                className="inline-flex items-center justify-center bg-higgs-amber hover:bg-higgs-amber-bright text-higgs-navy font-bold rounded-xl h-14 px-8 text-lg shadow-lg hover:shadow-xl transition-all w-full sm:w-auto group"
              >
                Simular Economia da Minha Casa
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/5527999396090?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20energia%20solar%20residencial."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border-2 border-higgs-navy text-higgs-navy hover:bg-higgs-navy hover:text-white font-bold rounded-xl h-14 px-8 text-lg transition-all w-full sm:w-auto"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Chamar no WhatsApp
              </a>
            </div>

            <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
              <Banknote className="h-6 w-6 text-emerald-600 shrink-0" />
              <p className="text-sm font-medium text-higgs-navy">
                💳 <strong>Financiamento 100% sem entrada</strong> em até 120x + 25 Anos de Garantia nos Painéis
              </p>
            </div>
          </motion.div>

          {/* Image Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-higgs-navy">
              {/* Fallback image if unsplash link fails, using a reliable one */}
              <img 
                src="https://images.unsplash.com/photo-1509391366360-1e97d526168e?q=80&w=1200&auto=format&fit=crop" 
                alt="Casa moderna com energia solar" 
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-higgs-navy/60 to-transparent" />
            </div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 border border-slate-100"
            >
              <div className="bg-emerald-100 p-2 rounded-full text-emerald-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Garantia Linear</p>
                <p className="text-sm font-bold text-higgs-navy">25 Anos de Eficiência</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-6 -right-6 bg-higgs-amber p-4 rounded-xl shadow-xl flex items-center gap-3"
            >
              <div className="bg-white/20 p-2 rounded-full text-higgs-navy">
                <Banknote size={24} />
              </div>
              <div>
                <p className="text-xs text-higgs-navy/80 font-semibold">Condição Especial</p>
                <p className="text-sm font-extrabold text-higgs-navy">Até 120x Sem Entrada</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
