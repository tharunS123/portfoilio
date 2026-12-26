"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * The current year. Rendered on the client so a static build from last year
 * doesn't keep printing last year's date; the build year is the fallback.
 */
export default function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR
  );
  return <>{year}</>;
}

const BUILD_YEAR = new Date().getFullYear();
