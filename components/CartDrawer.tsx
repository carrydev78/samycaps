"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "./CartContext";
import { getAssetSrc } from "@/lib/products";

const FREE_SHIPPING_THRESHOLD = 199;

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    totalItems,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const checkoutSummary = items
    .map(
      (item) =>
        `• ${item.quantity}x ${item.product.name} (${item.selectedColor}, Talla ${item.selectedSize}) - S/. ${(item.product.price * item.quantity).toFixed(2)}`
    )
    .join("\n");

  const whatsappCheckoutUrl = `https://wa.me/51999999999?text=${encodeURIComponent(
    `Hola SAMYCAP! Quiero finalizar mi pedido:\n${checkoutSummary}\n\nTotal: S/. ${subtotal.toFixed(2)}`
  )}`;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            aria-label="Carrito de compras"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8E7E7] bg-[#1e1e1e] px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#ff6b00]" />
                <h2 className="font-display text-xl font-bold uppercase tracking-wide">
                  Tu Carrito ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Cerrar carrito"
                className="rounded-lg p-1.5 text-[#d9d8d6] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Meter */}
            <div className="border-b border-[#E8E7E7] bg-[#f2f2f2] px-5 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#181c32]">
                <Truck className="h-4 w-4 shrink-0 text-[#148692]" />
                {remainingForFreeShipping === 0 ? (
                  <span className="font-semibold text-[#148692]">
                    ¡Genial! Tienes ENVÍO GRATIS a todo el Perú.
                  </span>
                ) : (
                  <span>
                    Te faltan{" "}
                    <strong className="text-[#ff6b00]">
                      S/. {remainingForFreeShipping.toFixed(2)}
                    </strong>{" "}
                    para envío gratis.
                  </span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#d9d8d6]">
                <div
                  className="h-full bg-[#148692] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f2f2f2] text-[#999]">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <p className="mt-4 font-display text-xl font-bold uppercase text-[#181c32]">
                    Tu carrito está vacío
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-[#666]">
                    Explora nuestra colección de gorras trail, urbanas, beanies y
                    sombreros UPF 50+.
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-5 rounded bg-[#ff6b00] px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e05e00]"
                  >
                    Ver Catálogo
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                      className="flex gap-3.5 rounded-lg border border-[#E8E7E7] bg-white p-3"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded bg-[#f5f5f5]">
                        <img
                          src={getAssetSrc(item.product.image)}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold leading-snug text-[#181c32]">
                              {item.product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() =>
                                removeItem(item.product.id, item.selectedColor)
                              }
                              aria-label={`Eliminar ${item.product.name}`}
                              className="text-slate-400 transition-colors hover:text-[#d32f2f]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-[#666]">
                            {item.selectedColor} · Talla {item.selectedSize}
                          </p>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded border border-[#d9d8d6] bg-[#f2f2f2]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.selectedColor,
                                  -1
                                )
                              }
                              aria-label="Disminuir cantidad"
                              className="px-2 py-1 text-[#333332] hover:text-[#ff6b00]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-bold text-[#181c32]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.selectedColor,
                                  1
                                )
                              }
                              aria-label="Aumentar cantidad"
                              className="px-2 py-1 text-[#333332] hover:text-[#ff6b00]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="font-display text-lg font-bold text-[#181c32]">
                            S/. {(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#E8E7E7] bg-[#f2f2f2] p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#666]">Subtotal</span>
                  <span className="font-display text-2xl font-extrabold text-[#181c32]">
                    S/. {subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#666]">
                  Despacho en 24h · Pago contraentrega, Yape/Plin o tarjeta.
                </p>

                <div className="mt-4 space-y-2.5">
                  <a
                    href={whatsappCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded bg-[#ff6b00] px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-[#e05e00]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Finalizar Pedido por WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full py-1.5 text-xs font-semibold text-[#666] underline-offset-2 hover:text-[#d32f2f] hover:underline"
                  >
                    Vaciar carrito
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
