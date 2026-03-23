/**
 * Client-only typed pub/sub for cross-feature signals (not authoritative state).
 * Server components must not import this module.
 */

export type EventMap = {
  /** Fired once the app shell is ready on the client (after listeners can subscribe). */
  "app:ready": { at: number };
};

export type EventName = keyof EventMap;

export type EventPayload<K extends EventName> = EventMap[K];

type Handler<K extends EventName> = (payload: EventPayload<K>) => void;

const listeners = new Map<EventName, Set<Handler<EventName>>>();

function getSet(name: EventName): Set<Handler<EventName>> {
  let set = listeners.get(name);
  if (!set) {
    set = new Set();
    listeners.set(name, set);
  }
  return set;
}

/** Stable string constants for grep / IDE navigation. */
export const EventTopic = {
  appReady: "app:ready",
} as const satisfies Record<string, EventName>;

export function emit<K extends EventName>(name: K, payload: EventPayload<K>): void {
  const set = listeners.get(name);
  if (!set?.size) return;
  for (const fn of set) {
    try {
      (fn as Handler<K>)(payload);
    } catch (err) {
      console.error("[eventBus]", name, err);
    }
  }
}

/** Subscribe; returns unsubscribe. */
export function on<K extends EventName>(name: K, handler: Handler<K>): () => void {
  const set = getSet(name);
  const wrapped = handler as Handler<EventName>;
  set.add(wrapped);
  return () => off(name, wrapped);
}

export function off<K extends EventName>(name: K, handler: Handler<K>): void {
  const set = listeners.get(name);
  if (!set) return;
  set.delete(handler as Handler<EventName>);
  if (set.size === 0) listeners.delete(name);
}
