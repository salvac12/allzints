"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCartStore, useCartCount } from "@/store/cartStore";
import { seccionesVisibles } from "@/lib/catalog";
import { AVISO_ENVIOS, FREE_SHIPPING_THRESHOLD } from "@/types/order";

// Solo las secciones visibles (ver SECCIONES_OCULTAS en lib/catalog.ts)
const leftLinks = seccionesVisibles.map((s) => ({
  label: s.label,
  href: `/productos?categoria=${s.id}`,
}));

const rightLinks = [
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const openCart = useCartStore((s) => s.openCart);
  const count = useCartCount();

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-dark text-white text-center py-2 text-sm font-body">
        Envío gratuito a partir de {FREE_SHIPPING_THRESHOLD}€
        {AVISO_ENVIOS && (
          <span className="block sm:inline text-white/70">
            <span className="hidden sm:inline"> · </span>
            {AVISO_ENVIOS.corto}
          </span>
        )}
      </div>

      {/* Main nav */}
      <nav className="bg-cream/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: logo + secciones de la tienda */}
            <div className="flex items-center gap-8">
              <Link href="/" className="flex-shrink-0">
                <Image
                  src="/images/productos/Logo.webp"
                  alt="All Zints"
                  width={120}
                  height={40}
                  className="h-10 w-auto"
                  priority
                />
              </Link>
              <div className="hidden md:flex items-center gap-8">
                {leftLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-texto hover:text-terracotta transition-colors text-lg font-semibold tracking-wide uppercase"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right side: Nosotros / Blog + cart + mobile toggle */}
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-6">
                {rightLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-texto hover:text-terracotta transition-colors text-sm font-medium tracking-wide"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              {/* Cart button */}
              <button
                onClick={openCart}
                className="relative p-2 text-texto hover:text-terracotta transition-colors"
                aria-label="Abrir carrito"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                  />
                </svg>
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-terracotta text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                    {count}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-texto"
                aria-label="Menú"
              >
                {mobileOpen ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18 18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-cream">
            <div className="px-4 py-4 space-y-3">
              {leftLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-texto hover:text-terracotta transition-colors text-lg font-semibold uppercase"
                >
                  {link.label}
                </Link>
              ))}
              {rightLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-texto hover:text-terracotta transition-colors text-base font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
