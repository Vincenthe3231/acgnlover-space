"use client";

import { useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EventTopic, on } from "@/lib/eventBus";
import { recordVisit } from "@/lib/api/recordVisit";
import { queryKeys } from "@/lib/query-keys";

const SESSION_KEY = "telemetry_visit_sent";

/** Prevents a second in-flight request when React Strict Mode runs the effect twice before the first settles. */
let telemetryVisitInFlight = false;

export default function TelemetryInit() {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationKey: queryKeys.telemetry.visit,
    mutationFn: () =>
      recordVisit(
        typeof window !== "undefined"
          ? `${window.location.pathname}${window.location.search}`
          : "/",
      ),
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.telemetry.visit, data);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore quota / private mode */
      }
    },
    onSettled: () => {
      telemetryVisitInFlight = false;
    },
  });

  useEffect(() => {
    return on(EventTopic.appReady, () => {
      try {
        if (sessionStorage.getItem(SESSION_KEY)) return;
        if (telemetryVisitInFlight) return;
        telemetryVisitInFlight = true;
      } catch {
        return;
      }
      mutate();
    });
  }, [mutate]);

  return null;
}
