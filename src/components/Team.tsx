"use client";

import { useTranslations } from "next-intl";

const teamMembers = ["ceo", "cto", "pm", "lead"];

export default function Team() {
  const t = useTranslations("team");

  return (
    <section id="team" className="py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy mb-4">{t("title")}</h2>
          <p className="text-gray text-lg">{t("subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member}
              className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-square bg-gradient-to-br from-blue/20 to-blue/5 flex items-center justify-center">
                <svg
                  className="w-24 h-24 text-blue/30"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-navy mb-1">
                  {t(`${member}.name`)}
                </h3>
                <p className="text-blue font-medium mb-2">{t(`${member}.position`)}</p>
                <p className="text-gray text-sm">{t(`${member}.description`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
