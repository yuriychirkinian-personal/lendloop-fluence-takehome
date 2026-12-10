import Link from "next/link";

export function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link className="brand" href={href} aria-label="LendLoop home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" role="img">
          <path d="M9.2 7.4a5.8 5.8 0 0 1 8.2 0l1.1 1.1-3.2 3.2-1.1-1.1a1.3 1.3 0 0 0-1.8 0l-5.8 5.8a1.3 1.3 0 0 0 0 1.8l1.1 1.1-3.2 3.2-1.1-1.1a5.8 5.8 0 0 1 0-8.2l5.8-5.8Z" />
          <path d="m23.3 12.7 1.1 1.1a1.3 1.3 0 0 1 0 1.8l-5.8 5.8a1.3 1.3 0 0 1-1.8 0l-1.1-1.1-3.2 3.2 1.1 1.1a5.8 5.8 0 0 0 8.2 0l5.8-5.8a5.8 5.8 0 0 0 0-8.2l-1.1-1.1-3.2 3.2Z" />
          <path d="m10.8 18.4 7.6-7.6 2.8 2.8-7.6 7.6-2.8-2.8Z" />
        </svg>
      </span>
      <span>LendLoop</span>
    </Link>
  );
}
