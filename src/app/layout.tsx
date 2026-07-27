import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luxe Elixir Cosmetics | Power in Every Drop",
  description:
    "Handcrafted luxury perfume oils. Garden Kisses and Silk & Saffron — 35ml of pure botanical artistry.",
  keywords: ["perfume oil", "luxury fragrance", "botanical", "handcrafted", "beauty elixir"],
  openGraph: {
    title: "Luxe Elixir Cosmetics",
    description: "Power in Every Drop",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
