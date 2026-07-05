import { useMemo } from "react";
import { type PubSubEvents } from "./events";

type Callback<T> = (data: T) => void;

// pubsub definition
class PubSub<TEvents extends object> {
  private listeners: {
    [K in keyof TEvents]?: Set<Callback<TEvents[K]>>;
  } = {};

  subscribe<K extends keyof TEvents>(event: K, callback: Callback<TEvents[K]>): () => void {
    if (!this.listeners[event]) {
      this.listeners[event] = new Set();
    }
    this.listeners[event]!.add(callback);

    return () => {
      this.listeners[event]!.delete(callback);
    };
  }

  publish<K extends keyof TEvents>(event: K, ...[payload]: TEvents[K] extends undefined ? [] : [TEvents[K]]): void {
    this.listeners[event]?.forEach((cb) => cb(payload as TEvents[K]));
  }
}

// singleton
const pubsub = new PubSub<PubSubEvents>();

const stablePubSub = {
  subscribe: pubsub.subscribe.bind(pubsub),
  publish: pubsub.publish.bind(pubsub),
};

const stableHookReturn = { pubsub: stablePubSub };

// hook
const usePubSub = () => {
  return useMemo(() => stableHookReturn, []);
};

export default usePubSub;
