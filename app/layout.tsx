import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "IA y gestión de iniciativas", template: "%s | IA y gestión de iniciativas" },
  description: "Boletines de inteligencia artificial y guías de trabajo para negocio y desarrollo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/">IA y gestión de iniciativas</Link>
            <nav aria-label="Navegación principal">
              <Link href="/#novedades">Novedades de IA</Link>
              <Link href="/#gestion">Gestión de iniciativas</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
