import { assertEquals } from "https://deno.land/std@0.190.0/testing/asserts.ts";
import {
  SHUTDOWN_DATE_ISO,
  getBrazilDayKey,
  isShutdown,
  shouldShowShutdownNotice,
  shutdownSkipResponse,
} from "./shutdown.ts";

Deno.test("LEVI stays online through 21/12/2026 23:59:59 BRT", () => {
  assertEquals(isShutdown(new Date("2026-12-01T12:00:00-03:00")), false);
  assertEquals(isShutdown(new Date("2026-12-21T23:59:59-03:00")), false);
});

Deno.test("LEVI stops running starting 22/12/2026 00:00:00 BRT", () => {
  assertEquals(isShutdown(new Date("2026-12-22T00:00:00-03:00")), true);
  assertEquals(isShutdown(new Date("2026-12-25T10:00:00-03:00")), true);
});

Deno.test("Shutdown notice reappears once per day in Brazil time until 21/12/2026", () => {
  const day1 = new Date("2026-12-01T10:00:00-03:00");
  const day2 = new Date("2026-12-02T00:05:00-03:00");
  const afterShutdown = new Date("2026-12-22T00:00:00-03:00");

  assertEquals(getBrazilDayKey(day1), "2026-12-01");
  assertEquals(shouldShowShutdownNotice(null, day1), true);
  assertEquals(shouldShowShutdownNotice("2026-12-01", day1), false);
  assertEquals(shouldShowShutdownNotice("2026-12-01", day2), true);
  assertEquals(shouldShowShutdownNotice(null, afterShutdown), false);
});

Deno.test("shutdownSkipResponse returns 200 skipped payload", async () => {
  const res = shutdownSkipResponse({ "Access-Control-Allow-Origin": "*" });
  assertEquals(res.status, 200);
  const body = await res.json();
  assertEquals(body, {
    skipped: true,
    reason: "service_discontinued",
    shutdownDate: SHUTDOWN_DATE_ISO,
  });
});