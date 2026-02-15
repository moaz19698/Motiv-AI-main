import FeatureCard from "@/components/FeatureCard";
import { Brain, Target, Calendar, BarChart3, Zap, Shield } from "lucide-react";
import taskIcon from "@/assets/task-icon.png";
import goalIcon from "@/assets/goal-icon.png";

const FeaturesSection = () => {
  const features = [
    {
      icon: Brain,
      title: "الذكاء الاصطناعي المتقدم",
      description: "مدرب ذكي يفهم أنماط عملك ويقدم اقتراحات مخصصة لتحسين إنتاجيتك وتحفيزك اليومي",
      color: "primary" as const,
    },
    {
      icon: Target,
      title: "إدارة الأهداف الذكية",
      description: "حدد أهدافك وتابع تقدمك مع تقسيم تلقائي للمهام وخطط عمل واضحة",
      color: "secondary" as const,
    },
    {
      icon: Calendar,
      title: "جدولة تلقائية",
      description: "تكامل مع تقويم Google لجدولة مهامك تلقائياً مع تجنب التعارضات",
      color: "success" as const,
    },
    {
      icon: BarChart3,
      title: "تحليلات وإحصائيات",
      description: "تقارير مفصلة عن إنتاجيتك ومعدل إنجازك مع رؤى لتحسين الأداء",
      color: "primary" as const,
    },
    {
      icon: Zap,
      title: "وضع التركيز",
      description: "جلسات بومودورو مخصصة مع موسيقى تركيز وتتبع فترات الإنتاجية",
      color: "secondary" as const,
    },
    {
      icon: Shield,
      title: "حماية وخصوصية",
      description: "بياناتك محمية بأعلى معايير الأمان مع خيارات التحكم في الخصوصية",
      color: "success" as const,
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary-soft text-primary rounded-full text-sm font-medium mb-6">
            <span className="ml-2">✨</span>
            مميزات فريدة
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 space-arabic">
            <span className="bg-gradient-primary bg-clip-text text-transparent">مميزات</span> تجعلك أكثر إنتاجية
          </h2>
          <p className="text-xl text-muted-foreground space-arabic max-w-3xl mx-auto leading-relaxed">
            اكتشف كيف يمكن لـ MotivAI أن يغير طريقة إدارتك للمهام والأهداف مع تقنيات الذكاء الاصطناعي المتطورة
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
                alt="إدارة المهام" 
                className="w-16 h-16 mb-6"
              />
              <h3 className="text-2xl font-bold text-card-foreground mb-4 space-arabic">
                إدارة المهام المتقدمة
              </h3>
              <p className="text-muted-foreground space-arabic leading-relaxed mb-6">
                نظام ذكي لتنظيم مهامك مع تقدير أوقات الإنجاز، تحديد الأولويات تلقائياً، وتتبع التقدم بشكل مرئي
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>تصنيف تلقائي للمهام حسب الأولوية</span>
                </li>
                <li className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>تقدير ذكي لأوقات الإنجاز</span>
                </li>
                <li className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>تذكيرات مخصصة ومتكيفة</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Goal Tracking Highlight */}
          <div className="order-1 lg:order-2">
            <div className="bg-gradient-soft rounded-2xl p-8 shadow-medium border border-border">
              <img 
                src={goalIcon} 
                alt="تتبع الأهداف" 
                className="w-16 h-16 mb-6"
              />
              <h3 className="text-2xl font-bold text-card-foreground mb-4 space-arabic">
                تحقيق الأهداف خطوة بخطوة
              </h3>
              <p className="text-muted-foreground space-arabic leading-relaxed mb-6">
                حول أحلامك إلى خطط عمل واضحة مع تتبع مستمر للتقدم ونصائح ذكية لتحقيق النجاح
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>تقسيم الأهداف إلى مراحل قابلة للتنفيذ</span>
                </li>
                <li className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>تتبع مرئي للتقدم والإنجازات</span>
                </li>
                <li className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>تحفيز ذكي ونصائح مخصصة</span>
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
