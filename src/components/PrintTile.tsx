import { cropStyle } from "../utils/crop-style";
import { useClientLayoutEffect } from "../hooks/use-layout-effect";
import React, { useRef } from "react";
import { applyCropToEl } from "../utils/crop";

// Crop the shared sheet without duplicating assets. / 裁切共享图集，不复制素材。
export default function PrintTile({
  i,
  className = "",
  style,
  ...rest
}: {
  i: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  useClientLayoutEffect(() => {
    applyCropToEl(ref.current, i);
    const onR = () => applyCropToEl(ref.current, i);
    addEventListener("resize", onR);
    return () => removeEventListener("resize", onR);
  }, [i]);
  return (
    <div
      ref={ref}
      className={className}
      style={{ ...cropStyle(i), ...style }}
    />
  );
}
