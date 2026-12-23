import type { ReactNode } from "react";

/** Native <details>, so the full list is in the page without client code. */
export function ShowMore({ first, rest, label }: { first: ReactNode; rest: ReactNode; label: string }) {
  return (
    <>
      {first}
      {rest && (
        <details className="group mt-4">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-sm text-ink-2 transition-colors hover:text-ink">
            <span aria-hidden className="text-ink-3 transition-transform group-open:rotate-90">▸</span>
            <span className="group-open:hidden">Show {label}</span>
            <span className="hidden group-open:inline">Hide {label}</span>
          </summary>
          <div className="mt-4">{rest}</div>
        </details>
      )}
    </>
  );
}
