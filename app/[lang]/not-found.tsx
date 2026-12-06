import { buttonVariants } from "@/components/ui/button";
import { DEFAULT_LOCALE, getDictionary } from "@/lib/i18n";
import Link from "next/link";

export default function NotFound() {
  const dict = getDictionary(DEFAULT_LOCALE);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-bold">{dict.notFound.title}</h1>
      <p className="text-muted-foreground">{dict.notFound.description}</p>
      <Link href="/" className={buttonVariants()}>
        {dict.notFound.backHome}
      </Link>
    </div>
  );
}
