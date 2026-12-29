"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};

/**
 * Renders nothing on the server and during hydration, then its children.
 *
 * Clerk's <SignIn /> and <SignUp /> render nothing on the server but check a
 * live "loaded" flag in the browser. If Clerk's script wins the race against
 * hydration, the two disagree and React reports a mismatch.
 */
export default function AfterHydration({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return hydrated ? children : null;
}
