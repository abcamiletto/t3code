import type { SVGProps } from "react";

/** PaperWrite's mark, under upstream's name so its call sites stay untouched. */
export function T3Wordmark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="24 12 55 78" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 12H79V72L73.5 90L68 72V22H57V88H46V56A22 22 0 0 1 46 12Z" fill="currentColor" />
    </svg>
  );
}
