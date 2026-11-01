import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "From the Editor's Desk | Shareef Padar",
  description:
    "A personal note from Shareef Padar — design engineer, B2B SaaS veteran, and the editor of The Portfolio Edition.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
