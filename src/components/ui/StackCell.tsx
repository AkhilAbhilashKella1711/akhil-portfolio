"use client";

import { useState } from "react";
import { BrandIcon } from "./BrandIcon";
import { brandHex } from "@/data/brand";

/** Hovering a cell brings up the tool's own brand colour — the only place on
 *  the page where colour enters the interface. */
export function StackCell({ id, label }: { id: string | null; label: string }) {
  const [hot, setHot] = useState(false);
  const hex = brandHex(id);

  return (
    <span
      className="cell"
      onPointerEnter={() => setHot(true)}
      onPointerLeave={() => setHot(false)}
    >
      <BrandIcon id={id} label={label} size={15} color={hot && hex ? hex : undefined} />
      <b>{label}</b>
    </span>
  );
}
