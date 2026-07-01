import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/providers/providers";

<<<<<<< HEAD
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";

const loraHeading = Lora({subsets:['latin'],variable:'--font-heading'});

const inter = Inter({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})
=======
export const metadata: Metadata = {
  title: "SkillSwap",
  description: "Community skill exchange app",
};
>>>>>>> 5a61a2b54a4da2126b67b8dbcd6eb360f34cc5a1

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
<<<<<<< HEAD
        <ThemeProvider>
           <TooltipProvider>
          {children}
          </TooltipProvider>
          </ThemeProvider>
=======
        <Providers>{children}</Providers>
>>>>>>> 5a61a2b54a4da2126b67b8dbcd6eb360f34cc5a1
      </body>
    </html>
  );
}
