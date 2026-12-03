"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Droplets,
  Filter,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  Sun,
  ThermometerSnowflake,
  Truck,
  X,
} from "lucide-react";
import {
  CATALOG_PRODUCTS,
  HEADWEAR_CATEGORIES,
  HEADWEAR_SIZES,
  HEADWEAR_TECHS,
  getAssetSrc,
  type CapProduct,
  type HeadwearSize,
  type HeadwearTech,
  type SortOption,
} from "@/lib/products";
import { useCart } from "./CartContext";

interface TechFeatureItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TECH_FEATURES: TechFeatureItem[] = [
  {
    id: "upf",
    title: "Protección Solar UPF 50+",
    description:
      "Bloquea más del 98% de los rayos UVA y UVB en caminatas prolongadas, trail y alta montaña.",
    badge: "Certificado",
    icon: Sun,
  },
  {
    id: "aerodry",
    title: "Secado Rápido AeroDry",
    description:
      "Bandas interiores hidrofóbicas que evacuan el sudor al instante evitando irritaciones o manchas.",
    badge: "Transpirable",
    icon: Droplets,
  },
  {
    id: "merino",
    title: "Lana Merino Termorreguladora",
    description:
      "Nuestros gorros alpinos conservan el calor corporal en frío extremo sin acumular humedad.",
    badge: "Térmico",
    icon: ThermometerSnowflake,
  },
  {
    id: "shipping",
    title: "Despacho Express 24h",
    description:
      "Envíos protegidos en caja rígida a Lima y provincias en 24–48 horas con seguimiento directo.",
    badge: "Todo el Perú",
    icon: Truck,
  },
  {
    id: "returns",
    title: "Cambios Sin Complicaciones",
    description:
      "¿Prefieres otra talla o silueta? Gestionamos tu cambio de forma rápida y gratuita.",
    badge: "Garantía 30d",
    icon: ShieldCheck,
  },
  {
    id: "quality",
    title: "Costuras y Materiales Outdoor",
    description:
      "Ripstop antidesgarro, mallas microperforadas láser y viseras indeformables listas para viajar.",
    badge: "Alta Duración",
    icon: Award,
  },
];

export default function Features() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    addToCart,
  } = useCart();

  const [selectedTechs, setSelectedTechs] = useState<HeadwearTech[]>([]);
  const [selectedSize, setSelectedSize] = useState<HeadwearSize | "Todas">(
    "Todas"
  );
  const [onlyDiscounted, setOnlyDiscounted] = useState<boolean>(false);
  const [maxPrice, setMaxPrice] = useState<number>(200);
  const [sortBy, setSortBy] = useState<SortOption>("relevancia");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] =
    useState<boolean>(false);
  const [selectedCardColor, setSelectedCardColor] = useState<
    Record<string, string>
  >({});

  const toggleTech = (tech: HeadwearTech) => {
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const resetFilters = () => {
    setSelectedCategory("Todas");
    setSelectedTechs([]);
    setSelectedSize("Todas");
    setOnlyDiscounted(false);
    setMaxPrice(200);
    setSearchQuery("");
    setSortBy("relevancia");
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CATALOG_PRODUCTS.filter((product) => {
      if (selectedCategory !== "Todas" && product.category !== selectedCategory) {
        return false;
      }
      if (
        selectedTechs.length > 0 &&
        !selectedTechs.includes(product.tech)
      ) {
        return false;
      }
      if (selectedSize !== "Todas" && !product.sizes.includes(selectedSize)) {
        return false;
      }
      if (onlyDiscounted && !product.discountPercent) {
        return false;
      }
      if (product.price > maxPrice) {
        return false;
      }
      if (
        q &&
        !`${product.name} ${product.category} ${product.tech} ${product.description}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "menor-precio") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "mayor-precio") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "mejor-valorados") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [
    selectedCategory,
    selectedTechs,
    selectedSize,
    onlyDiscounted,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const handleSelectColor = (productId: string, colorName: string) => {
    setSelectedCardColor((prev) => ({ ...prev, [productId]: colorName }));
  };

  const filterSidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#E8E7E7] pb-3">
        <h2 className="flex items-center gap-2 font-display text-lg font-extrabold uppercase tracking-wide text-[#181c32]">
          <SlidersHorizontal className="h-4 w-4 text-[#ff6b00]" />
          Filtros
        </h2>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#148692] hover:text-[#ff6b00]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Limpiar
        </button>
      </div>

      {/* Categorías */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#181c32]">
          Categorías
        </h3>
        <ul className="mt-2.5 space-y-1.5">
          {HEADWEAR_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.label;
            return (
              <li key={cat.label}>
                <button
                  type="button"
                  onClick={() => setSelectedCategory(cat.label)}
                  className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs transition-colors ${
                    active
                      ? "bg-[#ff6b00]/10 font-bold text-[#ff6b00]"
                      : "text-[#444] hover:bg-[#f2f2f2] hover:text-[#181c32]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="text-[11px] text-[#888]">({cat.count})</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Tecnología */}
      <div className="border-t border-[#E8E7E7] pt-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#181c32]">
          Tecnología / Material
        </h3>
        <div className="mt-2.5 space-y-2">
          {HEADWEAR_TECHS.map((tech) => {
            const checked = selectedTechs.includes(tech);
            return (
              <label
                key={tech}
                className="flex cursor-pointer items-center gap-2.5 text-xs text-[#444] hover:text-[#181c32]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleTech(tech)}
                  className="h-4 w-4 rounded border-[#ccc] text-[#ff6b00] accent-[#ff6b00]"
                />
                <span>{tech}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Tallas */}
      <div className="border-t border-[#E8E7E7] pt-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#181c32]">
          Tallas
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {(["Todas", ...HEADWEAR_SIZES] as const).map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`rounded border px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#181c32] bg-[#181c32] text-white"
                    : "border-[#d9d8d6] bg-white text-[#444] hover:border-[#ff6b00]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Precio */}
      <div className="border-t border-[#E8E7E7] pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#181c32]">
            Precio máximo
          </h3>
          <span className="text-xs font-bold text-[#ff6b00]">
            S/. {maxPrice}
          </span>
        </div>
        <input
          type="range"
          min={75}
          max={200}
          step={5}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Filtrar por precio máximo"
          className="mt-3 w-full cursor-pointer accent-[#ff6b00]"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[#777]">
          <span>S/. 75</span>
          <span>S/. 200</span>
        </div>
      </div>

      {/* Oferta toggle */}
      <div className="border-t border-[#E8E7E7] pt-4">
        <label className="flex cursor-pointer items-center justify-between text-xs font-bold text-[#181c32]">
          <span>Solo productos en oferta</span>
          <input
            type="checkbox"
            checked={onlyDiscounted}
            onChange={(e) => setOnlyDiscounted(e.target.checked)}
            className="h-4 w-4 rounded accent-[#d32f2f]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <section className="bg-[#f9f9f9] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Tatoo.ws Style Sidebar + Product Grid */}
        <div id="coleccion" className="scroll-mt-28">
          {/* Mobile Filter & Sort Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E8E7E7] bg-white px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded border border-[#d9d8d6] bg-[#f2f2f2] px-3 py-1.5 text-xs font-bold uppercase text-[#181c32] lg:hidden"
              >
                <Filter className="h-3.5 w-3.5 text-[#ff6b00]" />
                Filtros
              </button>
              <p className="text-xs font-medium text-[#555] sm:text-sm">
                Mostrando{" "}
                <strong className="text-[#181c32]">
                  {filteredProducts.length}
                </strong>{" "}
                {filteredProducts.length === 1 ? "producto" : "productos"}
              </p>

              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="inline-flex items-center gap-1 rounded-full bg-[#ff6b00]/10 px-2.5 py-1 text-xs font-semibold text-[#ff6b00]"
                >
                  &ldquo;{searchQuery}&rdquo;
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="hidden text-xs font-semibold text-[#666] sm:inline"
              >
                Ordenar por:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded border border-[#d9d8d6] bg-white px-3 py-1.5 text-xs font-semibold text-[#181c32] outline-none focus:border-[#ff6b00]"
              >
                <option value="relevancia">Relevancia</option>
                <option value="menor-precio">Menor precio</option>
                <option value="mayor-precio">Mayor precio</option>
                <option value="mejor-valorados">Mejor valorados</option>
              </select>
            </div>
          </div>

          {/* Mobile collapsible filters */}
          {isMobileFiltersOpen && (
            <div className="mb-6 rounded-lg border border-[#E8E7E7] bg-white p-5 lg:hidden">
              {filterSidebarContent}
            </div>
          )}

          {/* 2-Column Catalog Layout */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Sidebar */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28 rounded-lg border border-[#E8E7E7] bg-white p-5">
                {filterSidebarContent}
              </div>
            </aside>

            {/* Right Product Grid */}
            <div className="lg:col-span-9">
              {filteredProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-lg border border-[#E8E7E7] bg-white px-6 py-16 text-center">
                  <p className="font-display text-2xl font-bold uppercase text-[#181c32]">
                    No encontramos modelos con esos filtros
                  </p>
                  <p className="mt-2 text-sm text-[#666]">
                    Prueba limpiando los filtros o ampliando el rango de precio.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded bg-[#ff6b00] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#e05e00]"
                  >
                    Restablecer Filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product: CapProduct, idx: number) => {
                    const activeColor =
                      selectedCardColor[product.id] ??
                      product.colors[0]?.name ??
                      "Estándar";

                    return (
                      <motion.article
                        key={product.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.35, delay: idx * 0.05 }}
                        className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#E8E7E7] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#ff6b00]/60 hover:shadow-lg"
                      >
                        <div>
                          {/* Studio Product Image Box */}
                          <div className="relative aspect-square overflow-hidden bg-[#f5f5f5]">
                            <img
                              src={getAssetSrc(product.image)}
                              alt={product.name}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />

                            {/* Badges */}
                            <div className="absolute left-3 top-3 flex flex-col gap-1.5">
                              {product.discountPercent && (
                                <span className="rounded bg-[#d32f2f] px-2 py-0.5 text-[11px] font-extrabold uppercase text-white">
                                  -{product.discountPercent}%
                                </span>
                              )}
                              {product.badge && (
                                <span className="rounded bg-[#148692] px-2 py-0.5 text-[11px] font-bold uppercase text-white">
                                  {product.badge}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Card Body */}
                          <div className="p-4">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-[#148692]">
                                {product.line}
                              </span>
                              <div className="flex items-center gap-1 text-xs font-semibold text-[#333332]">
                                <Star className="h-3.5 w-3.5 fill-[#ff6b00] text-[#ff6b00]" />
                                <span>{product.rating.toFixed(1)}</span>
                                <span className="text-[11px] text-[#888]">
                                  ({product.reviewsCount})
                                </span>
                              </div>
                            </div>

                            <h3 className="mt-1 font-display text-xl font-bold uppercase leading-tight text-[#181c32] transition-colors group-hover:text-[#ff6b00]">
                              {product.name}
                            </h3>

                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#666]">
                              {product.description}
                            </p>

                            {/* Color Swatches */}
                            <div className="mt-3 flex items-center gap-2">
                              <span className="text-[11px] font-medium text-[#777]">
                                Color:
                              </span>
                              {product.colors.map((swatch) => {
                                const isColorSelected =
                                  activeColor === swatch.name;
                                return (
                                  <button
                                    key={swatch.name}
                                    type="button"
                                    onClick={() =>
                                      handleSelectColor(product.id, swatch.name)
                                    }
                                    title={swatch.name}
                                    aria-label={`Color ${swatch.name}`}
                                    className={`h-5 w-5 rounded-full border transition-transform ${
                                      isColorSelected
                                        ? "scale-110 border-[#1e1e1e] ring-2 ring-[#ff6b00]/40"
                                        : "border-[#ccc] hover:scale-105"
                                    }`}
                                    style={{ backgroundColor: swatch.hex }}
                                  />
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Price & Add to Cart */}
                        <div className="border-t border-[#f0f0f0] px-4 pb-4 pt-3">
                          <div className="flex items-baseline justify-between">
                            <div>
                              <span className="font-display text-2xl font-extrabold text-[#181c32]">
                                S/. {product.price.toFixed(2)}
                              </span>
                              {product.regularPrice && (
                                <span className="ml-2 text-xs text-[#888] line-through">
                                  S/. {product.regularPrice.toFixed(2)}
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] font-semibold text-[#666]">
                              {product.sizes.join(" · ")}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => addToCart(product, activeColor)}
                            className="mt-3 flex w-full items-center justify-center gap-2 rounded bg-[#ff6b00] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e05e00]"
                          >
                            <ShoppingCart className="h-4 w-4" />
                            Agregar al carrito
                          </button>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Part 2: Outdoor Technology & Benefits */}
        <div id="tecnologia" className="mt-20 scroll-mt-28 border-t border-[#E8E7E7] pt-14">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#148692]">
              Ingeniería Outdoor & Urbana
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-[#181c32] sm:text-4xl">
              Por qué elegir{" "}
              <span className="text-[#ff6b00]">SAMYCAP Outdoor</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#555] sm:text-base">
              Materiales testeados para sol intenso, lluvia ligera y uso diario en
              ruta o ciudad.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TECH_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-lg border border-[#E8E7E7] bg-white p-6 transition-all duration-300 hover:scale-[1.02] hover:border-[#ff6b00]/50 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#f2f2f2] text-[#ff6b00]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-[#148692]/10 px-3 py-1 text-[11px] font-bold uppercase text-[#148692]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold uppercase text-[#181c32]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
