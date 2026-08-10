"use client";

import { motion } from "framer-motion";
import { Shield, Banknote, HardHat, TrendingUp, Umbrella, Smartphone } from "lucide-react";

export default function AdvantagesGrid() {
  const advantages = [
    {
      icon: <Shield className="w-8 h-8 text-higgs-amber" />,
      title: "25 Anos de Garantia",
      description: "Módulos fotovoltaicos de altíssima durabilidade com garantia linear de geração."
    },
    {
      icon: <Banknote className="w-8 h-8 text-higgs-amber" />,
      title: "Financiamento em até 120x",
      description: "Você troca o valor da conta cara por uma parcela fixa que cabe no orçamento da família."
    },
    {
      icon: <HardHat className="w-8 h-8 text-higgs-amber" />,
      title: "Engenharia Residencial Própria",
      description: "Projetos calculados sob medida para o telhado da sua casa com equipe técnica especializada."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-higgs-amber" />,
      title: "Valorização do Imóvel",
      description: "Casas com energia solar valorizam até 20% no mercado imobiliário do Espírito Santo."
    },
    {
      icon: <Umbrella className="w-8 h-8 text-higgs-amber" />,
      title: "Proteção Contra Aumentos",
      description: "Fique imune aos aumentos anuais nas tarifas de energia elétrica e bandeiras tarifárias."
    },
    {
      icon: <Smartphone className="w-8 h-8 text-higgs-amber" />,
      title: "Monitoramento por App",
      description: "Acompanhe quanto a sua casa está gerando direto pelo celular 24h por dia."
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="vantagens" className="py-24 bg-higgs-slate">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-higgs-navy mb-6 font-heading">
            Por que escolher a HIGGS?
          </h2>
          <p className="text-lg text-slate-600">
            Muito mais do que instalar painéis, entregamos tranquilidade, economia garantida e um projeto de altíssimo padrão para sua residência.
          </p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {advantages.map((adv, index) => (
            <motion.div 
              key={index} 
              variants={item}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group"
            >
              <div className="w-16 h-16 bg-higgs-slate rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-higgs-navy transition-all">
                {adv.icon}
              </div>
              <h3 className="text-xl font-bold text-higgs-navy mb-3">{adv.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {adv.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
