"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Economia Residencial", href: "#economia" },
    { name: "Como Funciona", href: "#como-funciona" },
    { name: "Simulador", href: "#simulador" },
    { name: "Financiamento 120x", href: "#vantagens" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-white py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 z-50">
          <Image src="/logo.svg" alt="HIGGS Energia Solar" width={140} height={42} className="h-10 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-higgs-navy hover:text-higgs-amber transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href="https://wa.me/5527999396090?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-higgs-amber hover:bg-higgs-amber-bright text-higgs-navy font-bold rounded-xl px-6 h-12 shadow-lg hover:shadow-xl transition-all"
          >
            <Phone className="mr-2 h-4 w-4" />
            Solicitar Orçamento
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-higgs-navy z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-white z-40 flex flex-col pt-24 px-6 gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xl font-bold text-higgs-navy border-b border-gray-100 pb-4"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="https://wa.me/5527999396090?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-higgs-amber text-higgs-navy font-bold rounded-xl h-14 mt-4 text-lg"
            >
              <Phone className="mr-2 h-5 w-5" />
              Solicitar Orçamento
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
