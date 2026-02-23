import FeatureCard from "@/components/FeatureCard";
import { Brain, Target, Calendar, BarChart3, Zap, Shield } from "lucide-react";
import taskIcon from "@/assets/task-icon.png";
import goalIcon from "@/assets/goal-icon.png";
import { useLanguage } from "@/i18n";

const FeaturesSection = () => {
  const { t, isRTL } = useLanguage();

  const features = [
    {
      icon: Brain,
      title: t("landing.featuresSection.cards.advancedAi.title"),
      description: t("landing.featuresSection.cards.advancedAi.description"),
      color: "primary" as const,
    },
    {
      icon: Target,
      title: t("landing.featuresSection.cards.smartGoals.title"),
      description: t("landing.featuresSection.cards.smartGoals.description"),
      color: "secondary" as const,
    },
    {
      icon: Calendar,
      title: t("landing.featuresSection.cards.autoScheduling.title"),
      description: t("landing.featuresSection.cards.autoScheduling.description"),
      color: "success" as const,
    },
    {
      icon: BarChart3,
      title: t("landing.featuresSection.cards.analytics.title"),
      description: t("landing.featuresSection.cards.analytics.description"),
      color: "primary" as const,
    },
    {
      icon: Zap,
      title: t("landing.featuresSection.cards.focusMode.title"),
      description: t("landing.featuresSection.cards.focusMode.description"),
      color: "secondary" as const,
    },
    {
      icon: Shield,
      title: t("landing.featuresSection.cards.privacy.title"),
      description: t("landing.featuresSection.cards.privacy.description"),
      color: "success" as const,
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary-soft text-primary rounded-full text-sm font-medium mb-6">
            <span>✨</span>
            <span className={isRTL ? "mr-2" : "ml-2"}>{t("landing.featuresSection.badge")}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 space-arabic">
            <span className="bg-gradient-primary bg-clip-text text-transparent">{t("landing.featuresSection.titleHighlight")}</span>{" "}
            {t("landing.featuresSection.titleRest")}
          </h2>
          <p className="text-xl text-muted-foreground space-arabic max-w-3xl mx-auto leading-relaxed">
            {t("landing.featuresSection.subtitle")}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="transform transition-transform duration-300 hover:scale-105"
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
        
        

        {/* Feature Highlights */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Task Management Highlight */}
          <div className="order-2 lg:order-1">
            <div className="bg-card rounded-2xl p-8 shadow-medium border border-border">
              <img 
                src={taskIcon} 
                alt={t("landing.featuresSection.highlights.tasks.imageAlt")}
                className="w-16 h-16 mb-6"
              />
              <h3 className="text-2xl font-bold text-card-foreground mb-4 space-arabic">
                {t("landing.featuresSection.highlights.tasks.title")}
              </h3>
              <p className="text-muted-foreground space-arabic leading-relaxed mb-6">
                {t("landing.featuresSection.highlights.tasks.description")}
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>{t("landing.featuresSection.highlights.tasks.bullets.autoPrioritization")}</span>
                </li>
                <li className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>{t("landing.featuresSection.highlights.tasks.bullets.smartEstimation")}</span>
                </li>
                <li className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>{t("landing.featuresSection.highlights.tasks.bullets.adaptiveReminders")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Goal Tracking Highlight */}
          <div className="order-1 lg:order-2">
            <div className="bg-gradient-soft rounded-2xl p-8 shadow-medium border border-border">
              <img 
                src={goalIcon} 
                alt={t("landing.featuresSection.highlights.goals.imageAlt")}
                className="w-16 h-16 mb-6"
              />
              <h3 className="text-2xl font-bold text-card-foreground mb-4 space-arabic">
                {t("landing.featuresSection.highlights.goals.title")}
              </h3>
              <p className="text-muted-foreground space-arabic leading-relaxed mb-6">
                {t("landing.featuresSection.highlights.goals.description")}
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>{t("landing.featuresSection.highlights.goals.bullets.breakdown")}</span>
                </li>
                <li className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>{t("landing.featuresSection.highlights.goals.bullets.visualTracking")}</span>
                </li>
                <li className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>{t("landing.featuresSection.highlights.goals.bullets.smartMotivation")}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
