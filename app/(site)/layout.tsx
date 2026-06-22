import type { ReactNode } from "react";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";

interface SiteLayoutProps {
  children: ReactNode;
}

export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="relative z-10 min-h-screen">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
