"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAuthProfile } from "@/lib/api/fetchAuthProfile";
import { queryKeys } from "@/lib/query-keys";

export function useAuthProfile() {
  return useQuery({
    queryKey: queryKeys.auth.profile,
    queryFn: fetchAuthProfile,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 60 * 24,
  });
}

/** Invalidate cached profile after login/logout or profile updates */
export function useInvalidateAuthProfile() {
  const qc = useQueryClient();
  return () => {
    void qc.invalidateQueries({ queryKey: queryKeys.auth.profile });
    void qc.invalidateQueries({ queryKey: queryKeys.auth.user });
  };
}
