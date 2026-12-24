import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer } from "./Footer";
import { LanguageProvider } from "./LanguageProvider";
import { Navbar } from "./Navbar";

export function PublicSubpage({ title, description, children }: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-surface-container-low text-foreground antialiased">
        <Navbar />
        <main className="flex-1">
          <div className="border-b border-border bg-card px-4 pt-6 pb-8 sm:px-[30px] lg:px-16">
            <nav aria-label="เส้นทางหน้า">
              <ol className="flex items-center gap-2 text-sm text-muted-foreground">
                <li><Link href="/" className="rounded-sm hover:text-brand hover:underline">หน้าแรก</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{title}</li>
              </ol>
            </nav>
            <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">{title}</h1>
            <p className="mt-3 max-w-3xl text-muted-foreground">{description}</p>
          </div>
          {children}
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export type PublicDirectoryLink = {
  title: string;
  description: string;
  href: string;
  external?: boolean;
};

export function PublicDirectory({ title, items }: { title: string; items: PublicDirectoryLink[] }) {
  const linkClass = "group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-6";

  return (
    <section className="px-4 py-9 sm:px-[30px] lg:px-16">
      <h2 className="mb-5 text-2xl font-semibold">{title}</h2>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => {
          const Icon = item.external ? ArrowUpRight : ArrowRight;
          const content = (
            <>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold group-hover:text-brand">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                {item.external && <span className="sr-only"> (เปิดในแท็บใหม่)</span>}
              </div>
              <Icon className="size-5 shrink-0 text-brand" aria-hidden="true" />
            </>
          );

          return (
            <li key={item.href}>
              {item.external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{content}</a>
              ) : (
                <Link href={item.href} className={linkClass}>{content}</Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
