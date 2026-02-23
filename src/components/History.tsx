"use client";

import { useTranslations } from "next-intl";

const years = ["2018", "2020", "2021", "2022", "2023", "2024", "2025"];

export default function History() {
  const t = useTranslations("history");

  return (
    <section id="history" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy mb-4">{t("title")}</h2>
          <p className="text-gray text-lg">{t("subtitle")}</p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-blue/20 -translate-x-1/2 hidden md:block" />

          <div className="space-y-16">
            {years.map((year, index) => (
              <div
                key={year}
                className={`flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="flex-1 md:pr-12 md:text-right">
                  <div className="hidden md:block">
                    <h3 className="text-2xl font-bold text-navy mb-1">
                      {t(`items.${year}.title`)}
                    </h3>
                    <p className="text-gray">{t(`items.${year}.description`)}</p>
                  </div>
                </div>

                <div className="hidden md:flex w-8 h-8 bg-blue rounded-full items-center justify-center flex-shrink-0 z-10 mx-4">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>

                <div className="flex-1 md:pl-12">
                  <div className="md:hidden mb-2">
                    <h3 className="text-2xl font-bold text-navy mb-1">
                      {t(`items.${year}.title`)}
                    </h3>
                    <p className="text-gray">{t(`items.${year}.description`)}</p>
                  </div>
                  <div className="text-4xl font-bold text-blue/30">{year}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
