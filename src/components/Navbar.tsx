"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";
import type { SafeUser } from "@/lib/types";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<SafeUser | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setCurrentUser(data?.user || null);
        }
      })
      .catch(() => {
        if (active) setCurrentUser(null);
      });
    return () => {
      active = false;
    };
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setCurrentUser(null);
    setIsMobileMenuOpen(false);
    router.push("/");
    router.refresh();
  };

  const navLinks = [
    { label: "Beranda", href: "/#beranda" },
    { label: "Tentang Kami", href: "/#tentang" },
    { label: "Layanan", href: "/#layanan" },
    { label: "Menu Roti", href: "/#katalog" },
    { label: "Kontak", href: "/#kontak" },
  ];

  const isAdmin = currentUser?.role_name?.toLowerCase() === "admin";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-xl border-b border-surface-container shadow-[0_12px_36px_-8px_rgba(74,62,57,0.06)] transition-all">
      <div className="h-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link href="/#beranda" className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 rounded-full overflow-hidden border border-primary-container/40 bg-surface-container flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              fill
              className="object-cover"
              sizes="44px"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold text-primary tracking-tight leading-none group-hover:text-secondary transition-colors">
              Ayana
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary mt-0.5">
              Homemade Bakery
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi Utama">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors py-2 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {currentUser ? (
            <>
              <Link
                href={isAdmin ? "/dashboard" : "/akun"}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container text-secondary text-sm font-semibold hover:bg-surface-container-high transition-all"
              >
                <span className="material-symbols-outlined text-base">
                  {isAdmin ? "dashboard" : "person"}
                </span>
                <span>{isAdmin ? "Dashboard" : "Akun"}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-sm font-medium text-on-surface-variant hover:text-error transition-colors"
              >
                Keluar
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-surface-container text-secondary text-sm font-semibold hover:bg-surface-container-high transition-all"
            >
              Masuk
            </Link>
          )}

          <a
            href={siteConfig.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-[0_4px_20px_rgba(197,155,75,0.25)] hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-all"
          >
            <span className="material-symbols-outlined text-base">chat</span>
            <span>Pesan via WA</span>
          </a>
        </div>

        {/* Mobile/Tablet Hamburger Button */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={siteConfig.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary-container text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">chat</span>
            <span>Pesan WA</span>
          </a>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label={isMobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
            aria-expanded={isMobileMenuOpen}
          >
            <span className="material-symbols-outlined text-2xl">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-surface-container-high bg-surface px-6 py-5 shadow-xl animate-fadeIn">
          <nav className="flex flex-col gap-3" aria-label="Navigasi Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-on-surface hover:text-primary py-2 border-b border-surface-container transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="flex flex-col gap-2 pt-2">
              {currentUser ? (
                <>
                  <Link
                    href={isAdmin ? "/dashboard" : "/akun"}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-surface-container text-secondary text-sm font-semibold"
                  >
                    <span className="material-symbols-outlined text-base">
                      {isAdmin ? "dashboard" : "person"}
                    </span>
                    <span>{isAdmin ? "Buka Dashboard" : "Profil Akun"}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full px-5 py-2.5 rounded-xl text-sm font-semibold text-error hover:bg-error-container"
                  >
                    Keluar
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-surface-container text-secondary text-sm font-semibold"
                >
                  <span className="material-symbols-outlined text-base">login</span>
                  <span>Masuk Akun</span>
                </Link>
              )}

              <a
                href={siteConfig.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-white text-sm font-semibold shadow-md"
              >
                <span className="material-symbols-outlined text-base">chat</span>
                Pesan Antar via WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
