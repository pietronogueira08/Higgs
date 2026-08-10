"use client";

import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Estudo Gratuito",
      description: "Avaliamos sua conta e o potencial do seu telhado sem compromisso."
    },
    {
      num: "02",
      title: "Projeto & Homologação",
      description: "Engenheiros projetam seu sistema e cuidam da burocracia com a concessionária."
    },
    {
      num: "03",
      title: "Instalação Limpa",
      description: "Equipe especializada instala tudo de forma rápida e segura no seu telhado."
    },
    {
      num: "04",
      title: "Começo da Economia",
      description: "Sistema ativado! Você já começa a economizar até 95% na conta de luz imediatamente."
    }
  ];

  return (
    <section id="como-funciona" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold text-higgs-navy mb-6 font-heading">
            Como Funciona o Processo?
          </h2>
          <p className="text-lg text-slate-600">
            Nossa equipe cuida de absolutamente tudo para você. Desde o primeiro contato até a ativação do seu sistema.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-8 left-12 right-12 h-1 bg-slate-100 -z-10" />

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative text-center"
            >
              <div className="w-16 h-16 mx-auto bg-higgs-amber text-higgs-navy font-extrabold text-2xl rounded-full flex items-center justify-center mb-6 shadow-xl border-4 border-white">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-higgs-navy mb-3">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
