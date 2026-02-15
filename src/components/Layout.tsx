import { ReactNode } from "react";
import Navigation from "./Navigation";
import { useLanguage } from "@/i18n";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { dir, isRTL } = useLanguage();
  
  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Navigation />

      {/* ✅ default padding = sidebar closed width, responsive to RTL */}
      <main
        className={`
          min-h-screen
          ${isRTL ? 'pr-[92px] pl-4' : 'pl-[92px] pr-4'} pt-4 pb-6
          transition-all duration-300
          ${isRTL ? '[body.sidebar-expanded_&]:pr-[300px]' : '[body.sidebar-expanded_&]:pl-[300px]'}
        `}
      >
        {children}
      </main>
    </div>
  );
};

export default Layout;
