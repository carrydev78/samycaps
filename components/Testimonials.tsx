"use client";

import React from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Star, TrendingUp } from "lucide-react";

interface MetricItem {
  value: string;
  label: string;
  colorClass: string;
}

interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  initials: string;
  badgeBg: string;
  purchasedModel: string;
  quote: string;
  rating: number;
}

const METRICS: MetricItem[] = [
  {
    value: "+4,800",
    label: "Gorras y sombreros entregados en Perú",
    colorClass: "text-[#ff6b00]",
  },
  {
    value: "4.9 / 5",
    label: "Calificación promedio de clientes",
    colorClass: "text-[#148692]",
  },
  {
    value: "98.6%",
    label: "Clientes que recomiendan la marca",
    colorClass: "text-[#181c32]",
  },
  {
    value: "24h",
    label: "Tiempo promedio de despacho",
    colorClass: "text-[#ff6b00]",
  },
];

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    name: "Diego Paredes",
    city: "Lima",
    initials: "DP",
    badgeBg: "bg-[#ff6b00]",
    purchasedModel: "Gorra Trail AeroVent Pro",
    quote:
      "La llevé a una ruta de 25 km en Pachacamac y el secado rápido realmente se nota. No pesa nada, la visera no se deforma en la mochila y llegó al día siguiente.",
    rating: 5,
  },
  {
    id: "t-2",
    name: "Camila Huamán",
    city: "Cusco",
    initials: "CH",
    badgeBg: "bg-[#148692]",
    purchasedModel: "Sombrero Trekking Cordillera UPF 50+",
    quote:
      "El sombrero UPF 50+ fue clave en trekking de altura. El cordón de ajuste resiste ráfagas de viento fuerte y la ventilación superior evita el exceso de calor.",
    rating: 5,
  },
  {
    id: "t-3",
    name: "Rodrigo Salcedo",
    city: "Arequipa",
    initials: "RS",
    badgeBg: "bg-[#1e1e1e]",
    purchasedModel: "Gorro Térmico Merino Ridge",
    quote:
      "Excelente acabado en lana merino. Abriga muchísimo en madrugadas frías sin picar ni apretar. El empaque llegó impecable y con atención directa por WhatsApp.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section
      id="resenas"
      className="scroll-mt-28 border-t border-[#E8E7E7] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-2 gap-6 rounded-lg border border-[#E8E7E7] bg-[#f2f2f2] p-6 lg:grid-cols-4 lg:p-8"
        >
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="border-[#d9d8d6] lg:border-r lg:pr-6 lg:last:border-r-0"
            >
              <span
                className={`font-display text-3xl font-extrabold sm:text-4xl ${metric.colorClass}`}
              >
                {metric.value}
              </span>
              <p className="mt-1 text-xs font-medium text-[#555] sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Header */}
        <div className="mt-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#148692]">
              <TrendingUp className="h-4 w-4" />
              Opiniones Verificadas
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-[#181c32] sm:text-4xl">
              Experiencias en ruta y ciudad
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#555]">
            Valoraciones reales de corredores, montañistas y clientes diarios que
            pusieron a prueba nuestros gorros, gorras y sombreros.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="flex flex-col justify-between rounded-lg border border-[#E8E7E7] bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#ff6b00]/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${item.rating} de 5 estrellas`}
                  >
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="h-4 w-4 fill-[#ff6b00] text-[#ff6b00]"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded bg-[#148692]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#148692]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verificado
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#333332]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#f0f0f0] pt-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.badgeBg} font-display text-sm font-bold text-white`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#181c32]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#666]">{item.city}, Perú</p>
                  </div>
                </div>
                <p className="mt-3 inline-block rounded bg-[#f2f2f2] px-2.5 py-1 text-[11px] font-semibold text-[#333332]">
                  Compró: {item.purchasedModel}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
