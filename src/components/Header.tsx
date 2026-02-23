"use client";

import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Header() {
  const t = useTranslations("nav");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentLocale, setCurrentLocale] = useState(() => {
    if (typeof window !== "undefined") {
      const cookies = document.cookie.split("; ");
      const localeCookie = cookies.find((c) => c.startsWith("locale="));
      if (localeCookie) {
        return localeCookie.split("=")[1];
      }
    }
    return "ko";
  });
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLocale = async () => {
    const newLocale = currentLocale === "ko" ? "en" : "ko";
    document.cookie = `locale=${newLocale}; path=/; max-age=31536000`;
    setCurrentLocale(newLocale);
    router.refresh();
  };

  const navItems = [
    { key: "home", href: "#home" },
    { key: "about", href: "#about" },
    { key: "services", href: "#services" },
    { key: "history", href: "#history" },
    { key: "team", href: "#team" },
    { key: "contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link
          href="#home"
          className="text-2xl font-bold text-white tracking-tight"
        >
          IMPORT
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-white/80 hover:text-white transition-colors text-sm font-medium"
            >
              {t(item.key)}
            </a>
          ))}
          <button
            onClick={toggleLocale}
            className="ml-4 px-3 py-1.5 bg-blue rounded-full text-white text-sm font-medium hover:bg-blue/90 transition-colors"
          >
            {currentLocale === "ko" ? "EN" : "KO"}
          </button>
        </nav>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-navy absolute top-full left-0 right-0 shadow-lg">
          <nav className="flex flex-col py-4">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="px-6 py-3 text-white/80 hover:text-white hover:bg-white/5 transition-colors"
              >
                {t(item.key)}
              </a>
            ))}
            <button
              onClick={toggleLocale}
              className="mx-6 mt-2 py-2 bg-blue rounded-full text-white text-sm font-medium"
            >
              {currentLocale === "ko" ? "English" : "한국어"}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
