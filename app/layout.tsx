import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import { Navbar } from "@/components/ui/Navbar"
import { FavoritesProvider } from "@/context/FavoritesContext"
import { FilterProvider } from "@/context/FilterContext"
import { ThemeProvider } from "@/context/ThemeContext"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
  weight: ["400", "500", "600", "700", "800", "900"],
})

export const metadata: Metadata = {
  title: "Pokédex Lite — Browse & Discover Pokémon",
  description:
    "A premium Pokédex built with Next.js. Search, filter by type, mark favourites, and explore 1010+ Pokémon from every generation.",
  keywords: ["pokemon", "pokedex", "nextjs", "react", "pokeapi"],
  openGraph: {
    title: "Pokédex Lite",
    description: "Explore 1010+ Pokémon from every generation",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn("dark", inter.variable)} suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background text-foreground antialiased",
          inter.className
        )}
      >
        <ThemeProvider>
          <FavoritesProvider>
            <FilterProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
            </FilterProvider>
          </FavoritesProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
