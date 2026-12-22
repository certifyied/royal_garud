"use client";

import { useState } from "react";
import { Icon } from "./Icon";

const base = "/aviation/";

export function Photo({
  name,
  alt,
  className,
  priority = false,
}: {
  name: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div
      className={`${className ?? ""} grid place-items-center bg-[#243751] text-gold`}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
    >
      <Icon name="plane" size={52} />
    </div>
  ) : (
    <img
      className={className}
      src={`${base}${name}.webp`}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailed(true)}
    />
  );
}
