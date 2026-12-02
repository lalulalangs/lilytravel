import Link from "next/link";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/button";
import { DEFAULT_LOCALE, getDictionary, withLocalePath } from "@/lib/i18n";

export default function NotFound() {
  const dict = getDictionary(DEFAULT_LOCALE);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader locale={DEFAULT_LOCALE} />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          {dict.notFound.title}
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          {dict.notFound.description}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
          <Button asChild className="h-11 rounded-full px-6 text-sm font-semibold">
            <Link href={withLocalePath("id")}>{dict.notFound.backId}</Link>
          </Button>
          <Link
            href={withLocalePath("en")}
            className="text-sm font-medium text-primary hover:underline"
          >
            {dict.notFound.backEn}
          </Link>
        </div>
      </main>

      <SiteFooter locale={DEFAULT_LOCALE} />
    </div>
  );
}
