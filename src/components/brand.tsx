import { Link } from "@tanstack/react-router";

export function Brand() {
  return (
    <Link to="/" className="inline-flex items-center gap-3 text-foreground">
      <span className="brand-symbol" aria-hidden="true">
        ث
      </span>
      <span className="text-base font-extrabold">مساعد ثانوي</span>
    </Link>
  );
}