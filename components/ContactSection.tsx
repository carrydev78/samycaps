"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { CATALOG_PRODUCTS } from "@/lib/products";

interface ContactFormState {
  name: string;
  contact: string;
  model: string;
  city: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormState, string>>;

const MODEL_OPTIONS = [
  ...CATALOG_PRODUCTS.map(
    (p) => `${p.name} — S/. ${p.price.toFixed(2)}`
  ),
  "Pedido Mayorista / Corporativo (12+ uds.)",
];

const INITIAL_FORM: ContactFormState = {
  name: "",
  contact: "",
  model: MODEL_OPTIONS[0],
  city: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const validate = (values: ContactFormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Ingresa tu nombre completo.";
    }
    if (values.contact.trim().length < 6) {
      nextErrors.contact = "Ingresa un teléfono WhatsApp o correo válido.";
    }
    if (values.city.trim().length < 2) {
      nextErrors.city = "Indica tu distrito o ciudad de envío.";
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    const field = name as keyof ContactFormState;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const whatsappDirectText = encodeURIComponent(
    `Hola SAMYCAP! Soy ${form.name || "cliente"} (${form.city || "Perú"}). Quiero consultar/pedir: ${form.model}. ${form.message ? `Nota: ${form.message}` : ""}`
  );

  return (
    <section
      id="contacto"
      className="scroll-mt-28 border-t border-[#E8E7E7] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#E8E7E7] shadow-sm lg:grid-cols-12"
        >
          {/* Left Charcoal Info Panel (#1e1e1e) */}
          <div className="flex flex-col justify-between bg-[#1e1e1e] p-7 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-block rounded bg-[#ff6b00] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                Atención Directa & Pedidos
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-tight sm:text-4xl">
                ¿Necesitas asesoría para tu{" "}
                <span className="text-[#ff6b00]">próxima ruta</span>?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#d9d8d6]">
                Escríbenos para confirmar stock inmediato, coordinar envíos a
                provincia o cotizar pedidos grupales para clubes de trail y
                empresas.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3 rounded-lg bg-white/5 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#ff6b00]" />
                  <div>
                    <p className="text-sm font-bold text-white">
                      Horario de Tienda & Despachos
                    </p>
                    <p className="text-xs text-[#d9d8d6]">
                      Lunes a Sábado · 9:00 AM – 8:00 PM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg bg-white/5 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#148692]" />
                  <div>
                    <p className="text-sm font-bold text-white">
                      Cobertura Nacional
                    </p>
                    <p className="text-xs text-[#d9d8d6]">
                      Lima Metropolitana (24h) y todo el Perú (24–48h).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/51999999999?text=${whatsappDirectText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded bg-[#148692] px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#106e78]"
            >
              <MessageCircle className="h-4 w-4" />
              Escribir por WhatsApp Ahora
            </a>
          </div>

          {/* Right Form Panel */}
          <div className="bg-[#f9f9f9] p-7 sm:p-10 lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold uppercase text-[#181c32]">
              Comentarios, reservas o sugerencias
            </h3>
            <p className="mt-1 text-xs text-[#666]">
              Completa tus datos y te confirmamos disponibilidad al instante.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#333332]"
                  >
                    Nombre completo *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Ej. Luis Fernández"
                    className={`w-full rounded border bg-white px-3.5 py-2.5 text-sm text-[#181c32] outline-none transition-colors ${
                      errors.name
                        ? "border-[#d32f2f]"
                        : "border-[#d9d8d6] focus:border-[#ff6b00]"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#d32f2f]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#333332]"
                  >
                    WhatsApp o Email *
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    type="text"
                    value={form.contact}
                    onChange={handleChange}
                    placeholder="+51 999 888 777"
                    className={`w-full rounded border bg-white px-3.5 py-2.5 text-sm text-[#181c32] outline-none transition-colors ${
                      errors.contact
                        ? "border-[#d32f2f]"
                        : "border-[#d9d8d6] focus:border-[#ff6b00]"
                    }`}
                  />
                  {errors.contact && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#d32f2f]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.contact}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="model"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#333332]"
                  >
                    Producto de interés
                  </label>
                  <select
                    id="model"
                    name="model"
                    value={form.model}
                    onChange={handleChange}
                    className="w-full rounded border border-[#d9d8d6] bg-white px-3.5 py-2.5 text-sm text-[#181c32] outline-none focus:border-[#ff6b00]"
                  >
                    {MODEL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#333332]"
                  >
                    Ciudad / Distrito *
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Ej. Miraflores, Cusco, Trujillo..."
                    className={`w-full rounded border bg-white px-3.5 py-2.5 text-sm text-[#181c32] outline-none transition-colors ${
                      errors.city
                        ? "border-[#d32f2f]"
                        : "border-[#d9d8d6] focus:border-[#ff6b00]"
                    }`}
                  />
                  {errors.city && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#d32f2f]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.city}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#333332]"
                >
                  Comentarios o talla preferida
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Cuéntanos la talla, color o consulta sobre envío..."
                  className="w-full resize-none rounded border border-[#d9d8d6] bg-white px-3.5 py-2.5 text-sm text-[#181c32] outline-none focus:border-[#ff6b00]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded bg-[#ff6b00] px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e05e00]"
              >
                <Send className="h-4 w-4" />
                Enviar Solicitud
              </button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded border border-[#148692]/40 bg-[#148692]/10 p-4 text-sm text-[#181c32]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#148692]" />
                    <div>
                      <p className="font-bold">
                        ¡Solicitud registrada para {form.name}!
                      </p>
                      <p className="mt-1 text-xs text-[#444]">
                        Para acelerar el despacho hoy mismo, puedes enviar tu
                        consulta directo a WhatsApp:
                      </p>
                      <a
                        href={`https://wa.me/51999999999?text=${whatsappDirectText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded bg-[#148692] px-3.5 py-2 text-xs font-bold uppercase text-white hover:bg-[#106e78]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Abrir WhatsApp
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
