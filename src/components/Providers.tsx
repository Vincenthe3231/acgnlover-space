'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { persistQueryClient } from '@tanstack/react-query-persist-client';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { useState, useEffect, useSyncExternalStore } from 'react';
import { defaultShouldDehydrateQuery } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { fetchAuthProfile } from '@/lib/api/fetchAuthProfile';
import { queryKeys } from '@/lib/query-keys';
import { emit, EventTopic } from '@/lib/eventBus';
import { registerEventBusListeners } from '@/lib/registerEventBusListeners';
import TelemetryInit from '@/components/TelemetryInit';
import CanvasCursor from '@/components/CanvasCursor';

const MD_QUERY = '(min-width: 768px)';

function subscribeMd(cb: () => void) {
  const mq = window.matchMedia(MD_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

function getMdSnapshot() {
  return window.matchMedia(MD_QUERY).matches;
}

function getMdServerSnapshot() {
  return false;
}

function DesktopQueryDevtools() {
  const isMdUp = useSyncExternalStore(subscribeMd, getMdSnapshot, getMdServerSnapshot);
  if (!isMdUp) return null;
  return <ReactQueryDevtools initialIsOpen={false} />;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            gcTime: 1000 * 60 * 60 * 24, // 24 hours
            staleTime: 1000 * 60 * 5, // 5 minutes
          },
        },
      })
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const persister = createSyncStoragePersister({
        storage: window.localStorage,
      });

      persistQueryClient({
        queryClient,
        persister,
        dehydrateOptions: {
          shouldDehydrateQuery: (query) => {
            const key = query.queryKey[0];
            if (key === 'auth' || key === 'telemetry') return false;
            return defaultShouldDehydrateQuery(query);
          },
        },
      });
    }
  }, [queryClient]);

  useEffect(() => {
    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile });
    });
    return () => subscription.unsubscribe();
  }, [queryClient]);

  useEffect(() => {
    void queryClient.prefetchQuery({
      queryKey: queryKeys.auth.profile,
      queryFn: fetchAuthProfile,
    });
  }, [queryClient]);

  useEffect(() => {
    const teardown = registerEventBusListeners();
    queueMicrotask(() => {
      emit(EventTopic.appReady, { at: Date.now() });
    });
    return teardown;
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TelemetryInit />
      {children}
      <CanvasCursor />
      <DesktopQueryDevtools />
    </QueryClientProvider>
  );
}
