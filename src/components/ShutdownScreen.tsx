import { useTranslation } from "react-i18next";
import { AlertTriangle } from "lucide-react";
import { LeviLogo } from "@/components/LeviLogo";
import { LanguageSelector } from "@/components/LanguageSelector";
import elsdIcon from "@/assets/elsd-icon.png";

export function ShutdownScreen() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="w-full px-4 py-4 flex justify-end">
        <LanguageSelector />
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <section className="w-full max-w-lg rounded-3xl border border-destructive/30 bg-card p-8 sm:p-10 text-center shadow-xl space-y-6">
          <div className="flex justify-center">
            <LeviLogo size="lg" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-destructive/15 px-4 py-1.5 text-xs sm:text-sm font-semibold text-destructive">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{t("shutdownNotice.endedBadge")}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            {t("shutdownNotice.endedTitle")}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
            {t("shutdownNotice.endedMessage")}
          </p>

          <a
            href="https://wa.me/5518996344885"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm sm:text-base font-semibold text-foreground underline underline-offset-4 hover:text-destructive"
          >
            {t("shutdownNotice.contact")}
          </a>
        </section>
      </main>

      <footer className="border-t border-border py-5 px-4">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-widest text-foreground">LEVI ESCALAS</span>
            <span>© 2026 ELSD</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={elsdIcon} alt="ELSDigital.tech" className="h-7 w-7 rounded-full object-cover ring-1 ring-border" />
            <span>Desenvolvendo Soluções</span>
          </div>
        </div>
      </footer>
    </div>
  );
}