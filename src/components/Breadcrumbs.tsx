import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="surface-paper border-b border-[var(--line)]"
    >
      <ol className="container-site text-muted flex flex-wrap items-center gap-1.5 py-3.5 text-[0.8125rem]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li
              key={`${item.label}-${index}`}
              className="flex items-center gap-1.5"
            >
              {index > 0 ? (
                <ChevronRight
                  className="text-muted/45 h-3.5 w-3.5"
                  aria-hidden
                />
              ) : null}
              {isLast || !item.href ? (
                <span
                  className={
                    isLast
                      ? "font-display text-forest font-semibold"
                      : undefined
                  }
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-forest transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
