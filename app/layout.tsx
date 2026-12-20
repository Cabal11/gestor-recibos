import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-providers";
import "./globals.css";
import Providers from "./providers";
import { Toaster } from "sonner";
import { StarField } from "@/components/ui/star-field";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Control de Pagos y Contratos",
  description:
    "Aplicación para registrar pagos, contratos y servicios con número de referencia. Gestión completa CRUD para control financiero.",
  keywords: "pagos, contratos, servicios, finanzas, control, registro, referencia",
  openGraph: {
    title: "Control de Pagos y Contratos",
    description:
      "Aplicación para registrar pagos, contratos y servicios con número de referencia",
    images: [
      {
        url: "/media-image.png",
        width: 1200,
        height: 630,
        alt: "Control de Pagos y Contratos",
      },
    ],
    type: "website",
    siteName: "App de Finanzas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Control de Pagos y Contratos",
    description:
      "Aplicación para registrar pagos, contratos y servicios con número de referencia",
    images: ["/media-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Providers>
            <Toaster position="top-right" richColors closeButton />
            <StarField />
            {children}
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
