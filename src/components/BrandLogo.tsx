import { Brain } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  onClick?: () => void;
  size?: "md" | "lg";
  showText?: boolean;
};

const sizeStyles = {
  md: {
    logo: "w-8 h-8",
    icon: "h-5 w-5",
    text: "text-xl",
  },
  lg: {
    logo: "w-10 h-10",
    icon: "h-6 w-6",
    text: "text-2xl",
  },
};

const BrandLogo = ({ className, onClick, size = "md", showText = true }: BrandLogoProps) => {
  const styles = sizeStyles[size];
  return (
    <Link
      to="/"
      aria-label={showText ? undefined : "Motiv-AI"}
      className={cn(
        "flex items-center space-x-2 space-x-reverse hover:scale-105 transition-transform duration-300",
        className
      )}
      onClick={onClick}
    >
      <div className={cn("relative overflow-hidden", styles.logo)}>
        <div className="absolute inset-0 bg-gradient-primary rounded-lg animate-gradient-slow"></div>
        <div className="absolute inset-0.5 bg-background rounded-md flex items-center justify-center">
          <Brain className={cn("text-primary", styles.icon)} />
        </div>
      </div>
      {showText && (
        <span
          className={cn(
            "font-bold whitespace-nowrap bg-clip-text text-transparent bg-gradient-primary animate-gradient-slow",
            styles.text
          )}
        >
          Motiv-AI
        </span>
      )}
    </Link>
  );
};

export default BrandLogo;
