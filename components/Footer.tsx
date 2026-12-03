import React from "react";
import {
  Instagram,
  MessageCircle,
  Mountain,
  Music2,
  ShieldCheck,
} from "lucide-react";

interface FooterLink {
  label: string;
  href: string;
}

const CATALOG_LINKS: FooterLink[] = [
  { label: "Gorras Trail & Running", href: "#coleccion" },
  { label: "Gorras Urbanas", href: "#coleccion" },
  { label: "Trucker Outdoor", href: "#coleccion" },
  { label: "Gorros y Beanies", href: "#coleccion" },
  { label: "Sombreros Trekking", href: "#coleccion" },
];

const INFO_LINKS: FooterLink[] = [
  { label: "Tecnología UPF 50+", href: "#tecnologia" },
  { label: "Reseñas de Clientes", href: "#resenas" },
  { label: "Preguntas Frecuentes", href: "#faq" },
  { label: "Contacto y Pedidos", href: "#contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1e1e1e] pb-8 pt-14 text-[#d9d8d6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <a href="#inicio" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded bg-[#ff6b00] text-white">
                <Mountain className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-white">
                SAMY<span className="text-[#ff6b00]">CAP</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#b5b5b5]">
              Tienda especializada en gorros, gorras y sombreros outdoor y
              urbanos. Materiales técnicos, protección solar certificada y envío
              express a todo el país.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded bg-white/5 px-3 py-1.5 text-xs text-white">
              <ShieldCheck className="h-4 w-4 text-[#148692]" />
              Compra segura · Cambios garantizados
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Categorías
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CATALOG_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#b5b5b5] transition-colors hover:text-[#ff6b00]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Tienda
            </h3>
            <ul className="mt-4 space-y-2.5">
              {INFO_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#b5b5b5] transition-colors hover:text-[#ff6b00]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Comunidad Outdoor
            </h3>
            <p className="mt-4 text-sm text-[#b5b5b5]">
              Novedades de temporada, lanzamientos y ofertas exclusivas.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de SAMYCAP"
                className="flex h-10 w-10 items-center justify-center rounded border border-white/15 bg-white/5 text-white transition-colors hover:border-[#ff6b00] hover:bg-[#ff6b00]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok de SAMYCAP"
                className="flex h-10 w-10 items-center justify-center rounded border border-white/15 bg-white/5 text-white transition-colors hover:border-[#ff6b00] hover:bg-[#ff6b00]"
              >
                <Music2 className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/51999999999"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de SAMYCAP"
                className="flex h-10 w-10 items-center justify-center rounded border border-white/15 bg-white/5 text-white transition-colors hover:border-[#148692] hover:bg-[#148692]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#999] sm:flex-row">
          <p>
            © {new Date().getFullYear()} SAMYCAP Outdoor Store. Todos los
            derechos reservados.
          </p>
          <p className="text-[#ccc]">
            Diseñado y desarrollado por{" "}
            <span className="font-bold text-[#ff6b00]">Edgard</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
