"use client";

import { useState } from "react";
import { Calculator as CalculatorIcon, PiggyBank, Zap, Calendar, TrendingUp } from "lucide-react";

export default function Calculator() {
  const [currentBill, setCurrentBill] = useState<number>(750);

  // Math Logic
  const estimatedBillAfterSolar = currentBill * 0.08; // Pays only the minimum fee
  const monthlySavings = currentBill * 0.92;
  const annualSavings = monthlySavings * 12;
  const cumulative25YearSavings = annualSavings * 25;
  const estimatedInstallment = Math.round(currentBill * 0.85); // Installment smaller than current bill!

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const whatsappMessage = `Olá! Simulei no site da HIGGS minha conta residencial de ${formatCurrency(currentBill)} e vi que posso economizar ${formatCurrency(annualSavings)}/ano com 25 anos de garantia. Gostaria de um estudo gratuito!`;
  const whatsappUrl = `https://wa.me/5527999396090?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="simulador" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-higgs-amber/10 text-higgs-amber rounded-full mb-6">
            <CalculatorIcon size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-higgs-navy mb-6 font-heading">
            Descubra Quanto Você Vai Economizar
          </h2>
          <p className="text-lg text-slate-600">
            Use nossa calculadora inteligente para ver como a energia solar pode trocar a sua conta cara de luz por uma parcela fixa que cabe no seu bolso.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-higgs-slate rounded-3xl p-8 md:p-12 shadow-xl border border-slate-200">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Input */}
            <div>
              <label htmlFor="bill-slider" className="block text-xl font-bold text-higgs-navy mb-4">
                Qual o valor médio da sua conta de luz hoje?
              </label>
              
              <div className="text-5xl font-extrabold text-higgs-amber mb-8 tracking-tighter">
                {formatCurrency(currentBill)}
                <span className="text-xl text-slate-500 font-medium tracking-normal">/mês</span>
              </div>

              <input
                id="bill-slider"
                type="range"
                min="200"
                max="5000"
                step="50"
                value={currentBill}
                onChange={(e) => setCurrentBill(Number(e.target.value))}
                className="w-full h-3 bg-slate-300 rounded-lg appearance-none cursor-pointer accent-higgs-amber"
              />
              <div className="flex justify-between text-sm text-slate-500 font-medium mt-3">
                <span>R$ 200</span>
                <span>R$ 5.000+</span>
              </div>
            </div>

            {/* Right: Results */}
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600 shrink-0">
                  <PiggyBank size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500 mb-1">Economia Anual Estimada</p>
                  <p className="text-2xl font-bold text-emerald-600">{formatCurrency(annualSavings)}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
                <div className="bg-higgs-amber/20 p-3 rounded-xl text-higgs-amber shrink-0">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500 mb-1">Economia Acumulada em 25 Anos</p>
                  <p className="text-2xl font-bold text-higgs-amber">{formatCurrency(cumulative25YearSavings)}</p>
                </div>
              </div>

              <div className="bg-higgs-navy p-6 rounded-2xl shadow-lg flex items-start gap-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10" />
                <div className="bg-white/10 p-3 rounded-xl text-white shrink-0 relative z-10">
                  <Calendar size={24} />
                </div>
                <div className="relative z-10">
                  <p className="text-sm font-semibold text-slate-300 mb-1">Estimativa de Parcela (120x)</p>
                  <p className="text-3xl font-extrabold text-white mb-2">{formatCurrency(estimatedInstallment)}<span className="text-lg text-slate-300 font-normal">/mês</span></p>
                  <div className="inline-flex items-center text-xs font-bold bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded">
                    <Zap size={12} className="mr-1" />
                    Menor que sua conta atual!
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl h-16 px-8 text-lg md:text-xl shadow-xl hover:shadow-2xl transition-all w-full md:w-auto hover:-translate-y-1"
            >
              Quero Trocar Minha Conta de {formatCurrency(currentBill)} por Energia Solar
            </a>
            <p className="text-sm text-slate-500 mt-4">
              * Valores estimados. O projeto exato depende da análise do seu telhado e histórico de consumo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
