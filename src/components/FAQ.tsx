"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Como funciona o financiamento em até 120x para residências?",
    answer: "Trabalhamos com linhas de crédito específicas para energia solar. O financiamento pode cobrir 100% do projeto (equipamentos + instalação) sem entrada. O valor da parcela costuma ficar muito próximo ou até menor que a sua conta de luz atual, o que significa que o sistema se paga sozinho."
  },
  {
    question: "O que cobre a garantia de 25 anos dos painéis solares?",
    answer: "A garantia de 25 anos é a garantia linear de eficiência dos módulos fotovoltaicos, assegurando que o painel continuará gerando pelo menos 80% da sua capacidade nominal após 25 anos de uso. Além disso, os inversores possuem garantia padrão de 5 a 10 anos contra defeitos de fabricação."
  },
  {
    question: "E se minha casa for alugada ou eu me mudar no futuro?",
    answer: "Se você se mudar, o sistema de energia solar valoriza o imóvel, permitindo que você recupere o investimento na venda. Alternativamente, é possível desmontar e reinstalar os painéis na sua nova residência."
  },
  {
    question: "Em quanto tempo o sistema se paga (Payback)?",
    answer: "No Espírito Santo, devido à alta incidência solar e o valor da tarifa de energia, o tempo de retorno do investimento (payback) para residências costuma variar entre 3 e 5 anos. Depois disso, você terá décadas de energia praticamente gratuita."
  },
  {
    question: "Preciso fazer alguma obra pesada no telhado da minha casa?",
    answer: "Não! A instalação é limpa, rápida e não exige obras de alvenaria ou reformas no telhado. Utilizamos estruturas de fixação específicas para cada tipo de telha (cerâmica, fibrocimento, metálica) que garantem a vedação e integridade do seu telhado."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-higgs-slate">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-higgs-navy mb-6 font-heading">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-slate-600">
            Tire suas dúvidas sobre a instalação de energia solar na sua casa.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-2xl border transition-all ${
                openIndex === index ? "border-higgs-amber shadow-md" : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left px-6 py-6 flex items-center justify-between focus:outline-none"
              >
                <span className="font-bold text-lg text-higgs-navy pr-8">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-6 h-6 text-higgs-amber shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
