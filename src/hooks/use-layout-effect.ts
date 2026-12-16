import { useEffect, useLayoutEffect } from "react";
// Avoid layout effects during static rendering. / 静态渲染阶段不执行布局副作用。
export const useClientLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;
