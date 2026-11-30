import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DEFAULT_LOCALE, getDictionary, withLocalePath } from "@/lib/i18n";

export default function NotFound() {
  const dict = getDictionary(DEFAULT_LOCALE);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="text-sm font-semibold tracking-widest text-primary uppercase">
        {dict.notFound.code}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">
        {dict.notFound.title}
      </h1>
      <p className="mt-3 text-base text-muted-foreground">
        {dict.notFound.description}
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Button asChild className="rounded-full px-5">
          <Link href={withLocalePath("id")}>{dict.notFound.backId}</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full px-5">
          <Link href={withLocalePath("en")}>{dict.notFound.backEn}</Link>
        </Button>
      </div>
    </main>
  );
}
