import { isValidLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import Navbar from "./Navbar";

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return (
    <>
      <Navbar lang={lang} />
      {children}
    </>
  );
}
