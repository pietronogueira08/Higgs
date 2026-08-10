export default function MetricsStrip() {
  const metrics = [
    {
      value: "95%",
      label: "Economia Média na Conta Residencial",
    },
    {
      value: "25 Anos",
      label: "Garantia de Eficiência dos Painéis",
    },
    {
      value: "120x",
      label: "Financiamento (Troque a conta pela parcela)",
    },
    {
      value: "100%",
      label: "Homologação Sem Burocracia na Concessionária",
    },
  ];

  return (
    <section className="bg-higgs-navy py-12 border-b-4 border-higgs-amber">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-white/10 text-center">
          {metrics.map((metric, index) => (
            <div key={index} className="px-4">
              <p className="text-3xl md:text-4xl font-extrabold text-higgs-amber mb-2">
                {metric.value}
              </p>
              <p className="text-sm text-slate-300 font-medium leading-tight">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
