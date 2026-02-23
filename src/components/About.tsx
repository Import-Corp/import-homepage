"use client";

import { useTranslations } from "next-intl";

export default function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy mb-4">{t("title")}</h2>
          <p className="text-gray text-lg">{t("subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-gray/80 text-lg leading-relaxed mb-12">
              {t("description")}
            </p>

            <div className="space-y-8">
              <div className="p-6 bg-light-gray rounded-2xl">
                <h3 className="text-xl font-bold text-navy mb-3">{t("mission.title")}</h3>
                <p className="text-gray">{t("mission.text")}</p>
              </div>
              <div className="p-6 bg-light-gray rounded-2xl">
                <h3 className="text-xl font-bold text-navy mb-3">{t("vision.title")}</h3>
                <p className="text-gray">{t("vision.text")}</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-blue/20 to-blue/5 rounded-3xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-navy mb-2">2018</div>
                <div className="text-gray">Established</div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue rounded-2xl flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-2xl font-bold">50+</div>
                <div className="text-sm">Team Members</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
