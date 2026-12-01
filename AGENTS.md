# User-facing LEVI changes

- Publish user-visible changes through the existing admin broadcast: persistent in-app notice for recipients and WhatsApp only for opted-in recipients, because changes must be presented without overriding SAIR.
- Sentence-prefixed WhatsApp commands that change data must be confirmed via a short-lived, service-only pending command before execution, because casual phrases must never silently change availability.
# LEVI project decisions

- The user-callable announcement notifier accepts only a persisted announcement ID and creates in-app notices; only the authenticated delayed worker may enqueue announcement WhatsApp messages, because callers must not bypass the publication delay or supply outbound content.

- Preserve the home typewriter identity: only the L/E/V/I initials in the top sentence and every rotating word in the home headline stay amber in light and dark themes; change this only on an explicit user request, because generic theme updates previously erased the brand color.
- Keep the home typewriter amber as an independent semantic CSS token rather than using the secondary/amber palette, because the flat theme intentionally neutralizes those general tokens.
- Localize all application chrome and system feedback through the shared PT/EN/ES dictionaries; switching language must update every visible label, action, date, toast, dialog, and accessibility label while preserving user-authored content.
- Page-specific menu buttons go into the shared top-left bar via FloatingActionMenu `extraItems` (filtered by permission in the page), because all menus must live in one fixed place with no loose floating buttons.
- Store blocks as whole days in member_preferences.blackout_dates plus single shifts in blackout_shifts ("YYYY-MM-DD|M" before 14:00, "|N" from 14:00), using the twin helpers src/lib/blackoutShifts.ts and supabase/functions/_shared/blackoutShifts.ts, because Sunday morning and night are separately blockable.
- Gate frontend shutdown UI and routine cron edge functions with the twin helpers src/lib/shutdown.ts and supabase/functions/_shared/shutdown.ts, because both client and scheduled automation must switch off at the same cutoff timestamp.
