import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, Star, Users, CheckCircle, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const HeroSection = () => {
  const [showDemo, setShowDemo] = useState(false);
  const [animatedText, setAnimatedText] = useState(0);
  
  const animatedPhrases = [
    "الذكاء الاصطناعي",
    "الإنتاجية القصوى",
    // "تحقيق الأهداف",
    // "النجاح المستمر"
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedText((prev) => (prev + 1) % animatedPhrases.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  return (
    <section className="relative py-20 lg:py-32 bg-gradient-soft overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-right">
            

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 space-arabic leading-tight">
              <span className="block">حقق أهدافك مع</span>
              <span className="bg-gradient-primary bg-clip-text text-transparent min-h-[1.2em] block transition-all duration-500">
                {animatedPhrases[animatedText]}
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl text-muted-foreground mb-8 space-arabic leading-relaxed max-w-2xl mx-auto lg:mx-0">
              MotivAI يساعدك على تنظيم مهامك، تحقيق أهدافك، وتتبع تقدمك بذكاء اصطناعي يفهم احتياجاتك ويحفزك يومياً
            </p>

            

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/register">
                <Button variant="motivation" size="lg" className="text-lg px-8">
                  ابدأ مجاناً الآن
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
              {/* <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8"
                onClick={() => setShowDemo(true)}
              >
                <Play className="ml-2 h-5 w-5" />
                شاهد العرض التوضيحي
              </Button> */}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-strong">
              <img 
                src={heroImage} 
                alt="منصة MotivAI لإدارة المهام والأهداف"
                className="w-full h-auto"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20"></div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;