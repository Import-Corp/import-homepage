"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="bg-navy py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">IMPORT</h3>
            <p className="text-white/60 max-w-md">{t("description")}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#services" className="text-white/60 hover:text-white transition-colors">
                  {t("links.services")}
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-white/60 hover:text-white transition-colors">
                  {t("links.company")}
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-white/60 hover:text-white transition-colors">
                  {t("links.contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-white/60">
              <li>서울시 강남구 테헤란로 123</li>
              <li>02-1234-5678</li>
              <li>contact@import.co.kr</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/40 text-sm">
          {t("copyright")}
        </div>
      </div>
    </footer>
  );
}
