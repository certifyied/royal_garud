"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function NavigationFocus() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const route = pathname + "?" + search;
  const previous = useRef(route);
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (previous.current !== route) {
      document.getElementById("main")?.focus({ preventScroll: true });
    }
    previous.current = route;
    previousPath.current = pathname;
  }, [pathname, route]);
  return null;
}
