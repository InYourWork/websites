import { useLocation, useNavigate } from "react-router-dom";
import type { AnchorHTMLAttributes } from "react";
export function PageLink({
  to,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  const location = useLocation();
  const navigate = useNavigate();
  const depth = location.pathname.split("/").filter(Boolean).length;
  const href = ("../".repeat(depth) || "./") + to.replace(/^\//, "");
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.target
        )
          return;
        event.preventDefault();
        navigate(to);
      }}
    />
  );
}
