"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recordVisit } from "@/lib/api/recordVisit";
import { queryKeys } from "@/lib/query-keys";

export function useRecordVisit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: queryKeys.telemetry.visit,
    mutationFn: async () => {
      const path =
        typeof window !== "undefined"
          ? `${window.location.pathname}${window.location.search}`
          : "/";
      return recordVisit(path);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.telemetry.visit, data);
    },
  });
}
