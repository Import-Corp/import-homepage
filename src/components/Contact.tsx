"use client";

import { useTranslations } from "next-intl";
import { useState, FormEvent } from "react";

export default function Contact() {
  const t = useTranslations("contact");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSending(false);
    alert("Message sent successfully!");
  };

  return (
    <section id="contact" className="py-24 bg-navy">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">{t("title")}</h2>
          <p className="text-white/60 text-lg">{t("subtitle")}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder={t("form.name")}
                  required
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-blue transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder={t("form.email")}
                  required
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-blue transition-colors"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder={t("form.subject")}
                  required
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-blue transition-colors"
                />
              </div>
              <div>
                <textarea
                  placeholder={t("form.message")}
                  required
                  rows={5}
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-blue transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="w-full py-4 bg-blue text-white font-semibold rounded-xl hover:bg-blue/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? t("form.sending") : t("form.submit")}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="p-8 bg-white/5 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-6">
                {t("info.address")}
              </h3>
              <p className="text-white/60">{t("info.addressDetail")}</p>
            </div>

            <div className="p-8 bg-white/5 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-6">
                {t("info.phone")}
              </h3>
              <p className="text-white/60">02-1234-5678</p>
            </div>

            <div className="p-8 bg-white/5 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-6">
                {t("info.email")}
              </h3>
              <p className="text-white/60">{t("info.emailDetail")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
