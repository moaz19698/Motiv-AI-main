import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color?: "primary" | "secondary" | "success";
}

const FeatureCard = ({ icon: Icon, title, description, color = "primary" }: FeatureCardProps) => {
  const colorClasses = {
    primary: "bg-primary-soft text-primary",
    secondary: "bg-secondary-soft text-secondary",
    success: "bg-success-soft text-success",
  };

  return (
    <div className="group p-6 bg-card rounded-xl border border-border shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
      <div className={`w-12 h-12 ${colorClasses[color]} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-semibold text-card-foreground mb-2 space-arabic">
        {title}
      </h3>
      <p className="text-muted-foreground space-arabic leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;