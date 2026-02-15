import { useState } from "react";
import { Plus, Flame, Target, TrendingUp, Calendar, Award, Brain, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Habits = () => {
  const [selectedTab, setSelectedTab] = useState("today");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const habits = [
    {
      id: 1,
      title: "قراءة 30 دقيقة يومياً",
      description: "قراءة كتب تطوير الذات والتكنولوجيا",
      category: "تعلم",
      currentStreak: 15,
      bestStreak: 23,
      completedToday: true,
      weekProgress: [true, true, false, true, true, true, true],
      targetDays: 365,
      completedDays: 142,
      aiSuggestion: "أفضل وقت للقراءة: 7:00-7:30 صباحاً"
    },
    {
      id: 2,
      title: "ممارسة الرياضة",
      description: "تمارين رياضية لمدة 45 دقيقة",
      category: "صحة",
      currentStreak: 8,
      bestStreak: 12,
      completedToday: false,
      weekProgress: [true, true, true, false, true, false, false],
      targetDays: 200,
      completedDays: 89,
      aiSuggestion: "جرب التمرين في المساء لتحسين النوم"
    },
    {
      id: 3,
      title: "كتابة يومية",
      description: "كتابة 500 كلمة يومياً",
      category: "إبداع",
      currentStreak: 4,
      bestStreak: 18,
      completedToday: true,
      weekProgress: [false, true, true, true, true, false, true],
      targetDays: 365,
      completedDays: 201,
      aiSuggestion: "الكتابة الصباحية تحسن الإبداع بنسبة 40%"
    },
    {
      id: 4,
      title: "تأمل يومي",
      description: "جلسة تأمل لمدة 15 دقيقة",
      category: "صحة نفسية",
      currentStreak: 21,
      bestStreak: 21,
      completedToday: true,
      weekProgress: [true, true, true, true, true, true, true],
      targetDays: 365,
      completedDays: 78,
      aiSuggestion: "أنت في أفضل حالاتك! استمر في هذا الإيقاع"
    },
    {
      id: 5,
      title: "تعلم البرمجة",
      description: "ساعة واحدة من البرمجة والتطوير",
      category: "تطوير مهني",
      currentStreak: 12,
      bestStreak: 19,
      completedToday: false,
      weekProgress: [true, true, true, true, true, false, false],
      targetDays: 250,
      completedDays: 156,
      aiSuggestion: "ركز على المشاريع العملية لتحسين المهارات"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "تعلم": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "صحة": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "إبداع": return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "صحة نفسية": return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
      case "تطوير مهني": return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      default: return "bg-muted";
    }
  };

  const getStreakLevel = (streak: number) => {
    if (streak >= 30) return { level: "أسطوري", color: "text-yellow-400", icon: "👑" };
    if (streak >= 21) return { level: "ممتاز", color: "text-purple-400", icon: "🔥" };
    if (streak >= 14) return { level: "جيد جداً", color: "text-blue-400", icon: "⭐" };
    if (streak >= 7) return { level: "جيد", color: "text-green-400", icon: "✨" };
    return { level: "مبتدئ", color: "text-muted-foreground", icon: "🌱" };
  };

  const totalHabits = habits.length;
  const completedToday = habits.filter(h => h.completedToday).length;
  const activeStreaks = habits.filter(h => h.currentStreak > 0).length;
  const avgProgress = habits.reduce((acc, h) => acc + (h.completedDays / h.targetDays), 0) / habits.length * 100;

  return (
    <div className="min-h-screen bg-background p-3 sm:p-6 rtl">
      <div className="max-w-7xl mx-auto space-y-3 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-ai bg-clip-text text-transparent">
              تتبع العادات الذكي
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">ابن عادات إيجابية واحصل على اقتراحات مخصصة</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-xs sm:text-sm h-8 sm:h-10" onClick={() => setShowMobileFilters(!showMobileFilters)}>
              <Flame className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
              فلتر
            </Button>
            <Button className="bg-gradient-ai hover:opacity-90 text-xs sm:text-sm h-8 sm:h-10">
              <Plus className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
              عادة جديدة
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">اليوم</p>
                  <p className="text-xl sm:text-2xl font-bold">{completedToday}/{totalHabits}</p>
                </div>
                <Target className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">العادات النشطة</p>
                  <p className="text-xl sm:text-2xl font-bold">{activeStreaks}</p>
                </div>
                <Flame className="w-6 h-6 sm:w-8 sm:h-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 border-green-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">متوسط التقدم</p>
                  <p className="text-xl sm:text-2xl font-bold">{avgProgress.toFixed(0)}%</p>
                </div>
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">أفضل سلسلة</p>
                  <p className="text-xl sm:text-2xl font-bold">{Math.max(...habits.map(h => h.bestStreak))}</p>
                </div>
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Insights */}
        <Card className="bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 border-primary/20">
          <CardContent className="p-3 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
              <div className="p-2 sm:p-3 rounded-full bg-gradient-ai">
                <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="flex-1 w-full">
                <h3 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2">رؤى المدرب الذكي</h3>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
                  <div className="bg-glass rounded-lg p-2 sm:p-3">
                    <p className="text-xs sm:text-sm font-medium mb-0.5 sm:mb-1">🔥 أقوى عادة</p>
                    <p className="text-xs text-muted-foreground">تأمل يومي - 21 يوم</p>
                  </div>
                  <div className="bg-glass rounded-lg p-2 sm:p-3">
                    <p className="text-xs sm:text-sm font-medium mb-0.5 sm:mb-1">⚡ عادة تحتاج دعم</p>
                    <p className="text-xs text-muted-foreground">ممارسة الرياضة</p>
                  </div>
                  <div className="bg-glass rounded-lg p-2 sm:p-3">
                    <p className="text-xs sm:text-sm font-medium mb-0.5 sm:mb-1">📈 معدل النجاح</p>
                    <p className="text-xs text-muted-foreground">85% هذا الشهر</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mobile Filters */}
        {showMobileFilters && (
          <div className="sm:hidden p-3 bg-muted/30 rounded-lg">
            <p className="text-xs font-medium mb-2">تصفية العادات</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">الكل</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">تعلم</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">صحة</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">إبداع</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">صحة نفسية</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">تطوير مهني</Badge>
            </div>
          </div>
        )}

        {/* Habits List */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="today" className="text-xs sm:text-sm py-1.5 sm:py-2">اليوم</TabsTrigger>
            <TabsTrigger value="week" className="text-xs sm:text-sm py-1.5 sm:py-2">الأسبوع</TabsTrigger>
            <TabsTrigger value="progress" className="text-xs sm:text-sm py-1.5 sm:py-2">التقدم</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-3 sm:space-y-4">
            {habits.map((habit) => {
              const streakLevel = getStreakLevel(habit.currentStreak);
              
              return (
                <Card key={habit.id} className={`transition-all hover:shadow-medium ${
                  habit.completedToday ? 'bg-success/5 border-success/20' : ''
                }`}>
                  <CardContent className="p-3 sm:p-6">
                    <div className="flex items-start gap-2 sm:gap-4">
                      <button 
                        className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          habit.completedToday 
                            ? 'bg-success border-success text-white' 
                            : 'border-muted-foreground hover:border-primary'
                        }`}
                      >
                        {habit.completedToday && <span className="text-xs">✓</span>}
                      </button>
                      
                      <div className="flex-1 space-y-2 sm:space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-0">
                          <div>
                            <h3 className="text-sm sm:text-base font-semibold flex items-center gap-1 sm:gap-2">
                              {habit.title}
                              {habit.currentStreak >= 7 && (
                                <span className="text-xs sm:text-sm">{streakLevel.icon}</span>
                              )}
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground">{habit.description}</p>
                          </div>
                          <div className="flex flex-wrap gap-1 sm:text-left sm:space-y-1">
                            <Badge className={`text-xs ${getCategoryColor(habit.category)}`}>
                              {habit.category}
                            </Badge>
                            {habit.currentStreak > 0 && (
                              <div className="flex items-center gap-1 text-xs">
                                <Flame className="w-3 h-3 text-orange-400" />
                                <span className={streakLevel.color}>{habit.currentStreak} يوم</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 sm:gap-2">
                            <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              {habit.completedDays}/{habit.targetDays} يوم
                            </span>
                          </div>
                          
                          <Progress value={(habit.completedDays / habit.targetDays) * 100} className="w-20 sm:w-24 h-1.5 sm:h-2" />
                        </div>

                        {/* Week Progress */}
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm text-muted-foreground">الأسبوع:</span>
                          <div className="flex gap-1">
                            {habit.weekProgress.map((completed, index) => (
                              <div
                                key={index}
                                className={`w-3 h-3 sm:w-4 sm:h-4 rounded-sm ${
                                  completed ? 'bg-success' : 'bg-muted'
                                }`}
                                title={['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'][index]}
                              />
                            ))}
                          </div>
                          <span className="text-xs sm:text-sm text-muted-foreground">
                            {habit.weekProgress.filter(Boolean).length}/7
                          </span>
                        </div>

                        {/* Streak Info */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 sm:gap-4">
                            <div className="text-xs sm:text-sm">
                              <span className="text-muted-foreground">الحالية: </span>
                              <span className={`font-medium ${streakLevel.color}`}>
                                {habit.currentStreak} {streakLevel.level}
                              </span>
                            </div>
                            <div className="text-xs sm:text-sm">
                              <span className="text-muted-foreground">الأفضل: </span>
                              <span className="font-medium">{habit.bestStreak}</span>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm" className="text-xs h-7 sm:h-8">
                            تفاصيل
                          </Button>
                        </div>

                        {/* AI Suggestion */}
                        {habit.aiSuggestion && (
                          <div className="bg-primary/5 rounded-md p-1.5 sm:p-2 border border-primary/10">
                            <p className="text-xs flex items-center gap-1">
                              <Star className="w-3 h-3 text-primary" />
                              {habit.aiSuggestion}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>

          <TabsContent value="week" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  نظرة أسبوعية
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {habits.map((habit) => (
                    <div key={habit.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{habit.title}</h4>
                        <span className="text-sm text-muted-foreground">
                          {habit.weekProgress.filter(Boolean).length}/7 أيام
                        </span>
                      </div>
                      <div className="grid grid-cols-7 gap-2">
                        {['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'].map((day, index) => (
                          <div key={day} className="text-center">
                            <div className="text-xs text-muted-foreground mb-1">{day}</div>
                            <div className={`h-8 rounded-md flex items-center justify-center ${
                              habit.weekProgress[index] 
                                ? 'bg-success text-white' 
                                : 'bg-muted'
                            }`}>
                              {habit.weekProgress[index] ? '✓' : ''}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-4">
            {habits.map((habit) => (
              <Card key={habit.id}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{habit.title}</h3>
                      <Badge className={getCategoryColor(habit.category)}>
                        {habit.category}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>التقدم السنوي</span>
                        <span>{habit.completedDays}/{habit.targetDays} يوم</span>
                      </div>
                      <Progress 
                        value={(habit.completedDays / habit.targetDays) * 100} 
                        className="h-3"
                      />
                      <p className="text-xs text-muted-foreground text-left">
                        {((habit.completedDays / habit.targetDays) * 100).toFixed(1)}% مكتمل
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-2">
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">السلسلة الحالية</div>
                        <div className="text-lg font-bold text-orange-400">{habit.currentStreak}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">أفضل سلسلة</div>
                        <div className="text-lg font-bold text-purple-400">{habit.bestStreak}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">معدل النجاح</div>
                        <div className="text-lg font-bold text-success">
                          {((habit.completedDays / habit.targetDays) * 100).toFixed(0)}%
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {/* Achievement Badges */}
        <Card className="bg-gradient-motivation/10 border-secondary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              الإنجازات الأخيرة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-glass rounded-lg">
                <div className="text-2xl">🔥</div>
                <div>
                  <p className="font-medium">سلسلة 21 يوم</p>
                  <p className="text-sm text-muted-foreground">تأمل يومي</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-glass rounded-lg">
                <div className="text-2xl">📚</div>
                <div>
                  <p className="font-medium">قارئ مثابر</p>
                  <p className="text-sm text-muted-foreground">142 يوم قراءة</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-glass rounded-lg">
                <div className="text-2xl">✍️</div>
                <div>
                  <p className="font-medium">كاتب منتج</p>
                  <p className="text-sm text-muted-foreground">201 يوم كتابة</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Habits;