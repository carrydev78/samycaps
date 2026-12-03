"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Sun,
  Truck,
} from "lucide-react";
import {
  CATALOG_PRODUCTS,
  HEADWEAR_CATEGORIES,
  getAssetSrc,
  type HeadwearCategory,
} from "@/lib/products";
import { useCart } from "./CartContext";

export default function Hero() {
  const { selectedCategory, setSelectedCategory, addToCart } = useCart();
  const featuredTrail = CATALOG_PRODUCTS[0];
  const featuredSunHat = CATALOG_PRODUCTS[1];

  const handleQuickCategory = (cat: HeadwearCategory) => {
    setSelectedCategory(cat);
    const el = document.getElementById("coleccion");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="border-b border-[#E8E7E7] bg-white pb-12 pt-6 sm:pb-14 sm:pt-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#666]"
        >
          <a href="#inicio" className="hover:text-[#ff6b00]">
            Inicio
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#999]" />
          <a href="#coleccion" className="hover:text-[#ff6b00]">
            Accesorios Outdoor
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#999]" />
          <span className="font-semibold text-[#181c32]">
            Gorros, Gorras y Sombreros
          </span>
        </nav>

        {/* Main Split Category Banner */}
        <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-1.5 rounded bg-[#148692]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#148692]">
              <Sun className="h-3.5 w-3.5" />
              Temporada Outdoor & Urbano · UPF 50+
            </span>

            <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight text-[#181c32] sm:text-5xl lg:text-6xl">
              Gorros, Gorras y{" "}
              <span className="text-[#ff6b00]">Sombreros</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#555] sm:text-base">
              Equipamiento técnico para ruta, montaña y ciudad. Telas de secado
              rápido, protección solar certificada UPF 50+, lana merino térmica y
              hormas anatómicas listas para cualquier clima.
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#coleccion"
                className="inline-flex items-center justify-center gap-2 rounded bg-[#ff6b00] px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-[#e05e00]"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="https://wa.me/51999999999?text=Hola%20SAMYCAP!%20Quiero%20asesor%C3%ADa%20para%20elegir%20una%20gorra%20o%20sombrero"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded border border-[#1e1e1e] bg-white px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-[#1e1e1e] transition-colors hover:bg-[#1e1e1e] hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-[#148692]" />
                <span>Asesoría por WhatsApp</span>
              </a>
            </div>

            {/* Quick Category Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {HEADWEAR_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.label;
                return (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => handleQuickCategory(cat.label)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#ff6b00] bg-[#ff6b00] text-white"
                        : "border-[#d9d8d6] bg-[#f2f2f2] text-[#333332] hover:border-[#ff6b00] hover:text-[#ff6b00]"
                    }`}
                  >
                    {cat.label} ({cat.count})
                  </button>
                );
              })}
            </div>

            {/* Trust row */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E8E7E7] pt-4 text-xs font-medium text-[#555]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#ff6b00]" />
                Envío 24–48h a todo el Perú
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#148692]" />
                Cambios gratis por talla o modelo
              </span>
            </div>
          </motion.div>

          {/* Right Featured Studio Showcase Cards (Sand #EDDFCC & #f2f2f2) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6"
          >
            {/* Card 1 */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#E8E7E7] bg-[#EDDFCC]/45 p-4 transition-shadow hover:shadow-md">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#d32f2f] px-2 py-0.5 text-[11px] font-bold uppercase text-white">
                    -{featuredTrail.discountPercent}%
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#148692]">
                    {featuredTrail.tech}
                  </span>
                </div>
                <div className="my-3 aspect-square overflow-hidden rounded bg-[#f5f5f5]">
                  <img
                    src={getAssetSrc(featuredTrail.image)}
                    alt={featuredTrail.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#666]">
                  {featuredTrail.line}
                </p>
                <h2 className="mt-0.5 font-display text-xl font-bold uppercase text-[#181c32]">
                  {featuredTrail.name}
                </h2>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#d9d8d6]/70 pt-3">
                <div>
                  <span className="font-display text-2xl font-extrabold text-[#181c32]">
                    S/. {featuredTrail.price.toFixed(2)}
                  </span>
                  {featuredTrail.regularPrice && (
                    <span className="ml-2 text-xs text-[#777] line-through">
                      S/. {featuredTrail.regularPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(featuredTrail)}
                  className="rounded bg-[#1e1e1e] px-3 py-2 text-xs font-bold uppercase text-white transition-colors hover:bg-[#ff6b00]"
                >
                  Agregar
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#E8E7E7] bg-[#f2f2f2] p-4 transition-shadow hover:shadow-md">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#148692] px-2 py-0.5 text-[11px] font-bold uppercase text-white">
                    {featuredSunHat.badge}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#555]">
                    {featuredSunHat.tech}
                  </span>
                </div>
                <div className="my-3 aspect-square overflow-hidden rounded bg-[#f5f5f5]">
                  <img
                    src={getAssetSrc(featuredSunHat.image)}
                    alt={featuredSunHat.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#666]">
                  {featuredSunHat.line}
                </p>
                <h2 className="mt-0.5 font-display text-xl font-bold uppercase text-[#181c32]">
                  {featuredSunHat.name}
                </h2>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#d9d8d6] pt-3">
                <div>
                  <span className="font-display text-2xl font-extrabold text-[#181c32]">
                    S/. {featuredSunHat.price.toFixed(2)}
                  </span>
                  {featuredSunHat.regularPrice && (
                    <span className="ml-2 text-xs text-[#777] line-through">
                      S/. {featuredSunHat.regularPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(featuredSunHat)}
                  className="rounded bg-[#1e1e1e] px-3 py-2 text-xs font-bold uppercase text-white transition-colors hover:bg-[#ff6b00]"
                >
                  Agregar
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
