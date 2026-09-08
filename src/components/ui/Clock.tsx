"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit", minute: "2-digit", second: "2-digit",
  hour12: false, timeZone: "Asia/Kolkata",
});

/** Hyderabad wall clock. Renders a placeholder on the server so the markup
 *  matches on hydration. */
export function Clock() {
  const [t, setT] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <>{t ?? "--:--:--"}</>;
}
