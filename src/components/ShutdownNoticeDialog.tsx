import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AlertTriangle, CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getDismissedShutdownDay,
  markShutdownNoticeDismissed,
  shouldShowShutdownNotice,
} from "@/lib/shutdown";

export function ShutdownNoticeDialog() {
  const { t } = useTranslation();
  const [open, setOpen] = useState<boolean>(() =>
    shouldShowShutdownNotice(getDismissedShutdownDay()),
  );

  useEffect(() => {
    const recheck = () => {
      if (shouldShowShutdownNotice(getDismissedShutdownDay())) {
        setOpen(true);
      }
    };
    const timer = window.setInterval(recheck, 60_000);
    window.addEventListener("focus", recheck);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", recheck);
    };
  }, []);

  const handleDismiss = () => {
    markShutdownNoticeDismissed();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <Dialog open={open}>
      <DialogContent
        className="z-[100] max-w-lg border-2 border-destructive/80 ring-4 ring-destructive/25 p-6 sm:p-8 [&>button.absolute]:hidden"
        onEscapeKeyDown={(event) => event.preventDefault()}
        onPointerDownOutside={(event) => event.preventDefault()}
        onInteractOutside={(event) => event.preventDefault()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-destructive animate-pulse"
        />

        <DialogHeader className="items-center text-center sm:text-center space-y-4">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute inline-flex h-full w-full rounded-full bg-destructive/35 animate-ping"
            />
            <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-destructive/15 text-destructive ring-2 ring-destructive/60 animate-pulse">
              <AlertTriangle className="h-8 w-8" />
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-destructive px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wide text-destructive-foreground shadow-md animate-pulse">
            <CalendarClock className="h-4 w-4 shrink-0" />
            <span>{t("shutdownNotice.badge")}</span>
          </div>

          <DialogTitle className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            {t("shutdownNotice.title")}
          </DialogTitle>

          <DialogDescription className="text-base sm:text-lg font-semibold leading-relaxed text-foreground pt-1">
            {t("shutdownNotice.message")}
          </DialogDescription>

          <p className="text-sm text-muted-foreground">
            {t("shutdownNotice.submessage")}
          </p>
        </DialogHeader>

        <DialogFooter className="pt-4 sm:justify-center">
          <Button
            type="button"
            size="lg"
            variant="destructive"
            onClick={handleDismiss}
            className="w-full text-base font-bold tracking-wide shadow-lg"
          >
            {t("shutdownNotice.acknowledge")}
          </Button>
          <a
            href="https://wa.me/5518996344885"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full pt-1 text-center text-sm font-semibold text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            {t("shutdownNotice.contact")}
          </a>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}