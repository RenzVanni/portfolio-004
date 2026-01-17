import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/custom/AppSidebar/AppSidebar";
import { ThemeProvider } from "@/components/custom/ThemeProvider";
import { Toaster } from "react-hot-toast";
import { FileUser } from "lucide-react";
import Resume from "@/components/custom/Profile/Resume/Resume";
import Contact from "@/components/custom/Profile/Contact/Contact";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "my portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider>
            <AppSidebar />
            <main className="w-full lg:h-screen lg:overflow-hidden flex flex-col">
              <div className="w-full py-5 flex items-center justify-between px-3">
                <SidebarTrigger />
                <div className="flex items-center gap-3">
                  <Resume />
                  {/* <Contact /> */}
                </div>
              </div>
              <hr />
              {children}
            </main>
          </SidebarProvider>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
