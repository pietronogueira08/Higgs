import { Phone } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/5527999396090?text=Olá!%20Gostaria%20de%20falar%20com%20um%20consultor%20da%20HIGGS."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center group"
    >
      <div className="mr-3 bg-white px-4 py-2 rounded-lg shadow-lg border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none translate-x-4 group-hover:translate-x-0">
        <span className="text-sm font-bold text-higgs-navy whitespace-nowrap">Simular no WhatsApp</span>
      </div>
      <div className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-2xl relative">
        <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75" />
        <Phone className="w-8 h-8 relative z-10" />
      </div>
    </a>
  );
}
