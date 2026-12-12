import { getDictionary, isValidLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const socialLinks = [
    { href: "https://www.facebook.com/sensilence", label: dict.footer.facebook },
    {
      href: "https://www.facebook.com/groups/senseofsilence",
      label: dict.footer.facebookGroup,
    },
    {
      href: "https://www.instagram.com/sensilence/",
      label: dict.footer.instagram,
    },
    {
      href: "https://play.google.com/store/apps/details?id=com.music.android.sensilence",
      label: dict.footer.androidApp,
    },
    {
      href: "https://apps.apple.com/ca/app/%D0%B2%D1%96%D0%B4%D1%87%D1%83%D1%82%D1%82%D1%8F-%D1%82%D0%B8%D1%88%D1%96/id6844367315",
      label: dict.footer.iosApp,
    },
  ];

  return (
    <>
      {children}
      <footer className="border-t border-border/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            {dict.footer.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href={`/${lang}/privacy`}
              className="text-muted-foreground hover:text-foreground"
            >
              {dict.footer.privacyPolicy}
            </a>
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
