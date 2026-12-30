import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Soporte · Kazevel OS & Kazevel Air",
  description:
    "Contacto oficial y solicitud de soporte técnico para Kazevel OS y Kazevel Air por GreSoft Automotive.",
};

export default function SoporteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
