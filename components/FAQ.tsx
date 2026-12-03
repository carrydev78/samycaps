"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "¿Cómo elijo la talla correcta para mi gorra o sombrero?",
    answer:
      "La mayoría de nuestras gorras urbanas, trail y trucker cuentan con ajuste regulable (54 a 62 cm). En sombreros trekking disponibles en tallas S/M (55–57 cm) y M/L (58–60 cm), incluimos banda elástica interna y cordón regulable.",
  },
  {
    id: "faq-2",
    question: "¿Cuánto demora el envío y tienen envío gratis?",
    answer:
      "Realizamos envíos a todo el Perú en 24h para Lima Metropolitana y 24–48h para provincias. En pedidos desde S/. 199 el envío es totalmente gratuito y todas las gorras viajan en caja rígida protectora.",
  },
  {
    id: "faq-3",
    question: "¿La protección solar UPF 50+ se pierde al lavar el sombrero?",
    answer:
      "No. La protección UPF 50+ proviene de la densidad y tejido de la fibra técnica, por lo que no se lava ni se desgasta. Recomendamos lavado a mano con agua fría y jabón neutro, secado a la sombra.",
  },
  {
    id: "faq-4",
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Aceptamos Yape, Plin, tarjetas de crédito y débito, transferencia bancaria y pago contraentrega en distritos seleccionados de Lima.",
  },
  {
    id: "faq-5",
    question: "¿Puedo cambiar de talla o modelo si no me queda como esperaba?",
    answer:
      "Sí, cuentas con hasta 30 días desde la recepción para solicitar un cambio de talla o modelo sin complicaciones, siempre que la prenda conserve sus etiquetas originales.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-28 border-t border-[#E8E7E7] bg-[#f9f9f9] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff6b00]">
            <HelpCircle className="h-4 w-4" />
            Preguntas Frecuentes
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-[#181c32] sm:text-4xl">
            Dudas sobre tallas, envíos y cuidados
          </h2>
          <p className="mt-2.5 text-sm text-[#555] sm:text-base">
            Todo lo que necesitas saber antes de confirmar tu compra.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-lg border bg-white transition-all duration-200 ${
                  isOpen
                    ? "border-[#ff6b00] shadow-sm"
                    : "border-[#E8E7E7] hover:border-[#ccc]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="font-display text-lg font-bold uppercase text-[#181c32]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#ff6b00] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#f0f0f0] px-5 pb-5 pt-3 text-sm leading-relaxed text-[#555] sm:px-6">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
