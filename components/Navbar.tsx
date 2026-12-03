"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  MessageCircle,
  Mountain,
  Search,
  ShoppingCart,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "./CartContext";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Catálogo", href: "#coleccion" },
  { label: "Tecnología", href: "#tecnologia" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const { totalItems, openCart, searchQuery, setSearchQuery } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    const catalogEl = document.getElementById("coleccion");
    if (e.target.value.trim().length === 1 && catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Top Charcoal Utility Bar (tatoo.ws #1e1e1e bar) */}
      <div className="bg-[#1e1e1e] text-[#d9d8d6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Truck className="h-3.5 w-3.5 shrink-0 text-[#ff6b00]" />
            <span className="font-medium">
              Envío GRATIS desde <strong className="text-white">S/. 199</strong> ·
              Despacho express 24h en Perú
            </span>
          </div>
          <div className="hidden items-center gap-5 font-semibold uppercase tracking-wider sm:flex">
            <a href="#coleccion" className="transition-colors hover:text-[#ff6b00]">
              Active
            </a>
            <a href="#coleccion" className="transition-colors hover:text-[#ff6b00]">
              Expeditions
            </a>
            <a href="#tecnologia" className="transition-colors hover:text-[#ff6b00]">
              Garantía UPF 50+
            </a>
          </div>
        </div>
      </div>

      {/* Main White Store Header */}
      <div className="border-b border-[#E8E7E7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <a href="#inicio" className="group flex shrink-0 items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded bg-[#1e1e1e] text-[#ff6b00] transition-colors group-hover:bg-[#ff6b00] group-hover:text-white">
              <Mountain className="h-5 w-5" />
            </span>
            <div className="leading-none">
              <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#181c32]">
                SAMY<span className="text-[#ff6b00]">CAP</span>
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#148692]">
                Outdoor Gear
              </span>
            </div>
          </a>

          {/* Desktop Search Bar */}
          <div className="hidden max-w-md flex-1 md:block">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Buscar gorras trail, beanies, sombreros UPF 50+..."
                aria-label="Buscar productos"
                className="w-full rounded border border-[#d9d8d6] bg-[#f2f2f2] py-2 pl-4 pr-10 text-sm text-[#181c32] placeholder-[#777] outline-none transition-colors focus:border-[#ff6b00] focus:bg-white"
              />
              <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666]" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-bold uppercase tracking-wider text-[#333332] transition-colors hover:text-[#ff6b00]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions: WhatsApp + Cart + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://wa.me/51999999999?text=Hola%20SAMYCAP%2C%20quiero%20consultar%20por%20gorras%20y%20sombreros"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded border border-[#148692] px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#148692] transition-colors hover:bg-[#148692] hover:text-white sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={openCart}
              aria-label="Abrir carrito de compras"
              className="relative inline-flex items-center gap-2 rounded bg-[#ff6b00] px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e05e00]"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Carrito</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1e1e1e] px-1.5 text-[11px] font-extrabold text-white">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#d9d8d6] text-[#181c32] hover:border-[#ff6b00] hover:text-[#ff6b00] lg:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search & Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-[#E8E7E7] bg-white lg:hidden"
            >
              <div className="space-y-3 px-4 py-4">
                <div className="relative md:hidden">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Buscar gorras, beanies, sombreros..."
                    className="w-full rounded border border-[#d9d8d6] bg-[#f2f2f2] py-2 pl-3.5 pr-9 text-sm text-[#181c32] outline-none focus:border-[#ff6b00]"
                  />
                  <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666]" />
                </div>

                <div className="grid grid-cols-1 gap-1">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="rounded px-3 py-2.5 text-sm font-bold uppercase tracking-wide text-[#333332] hover:bg-[#f2f2f2] hover:text-[#ff6b00]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
