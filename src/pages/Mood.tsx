import { useState } from "react";
import { Plus, Calendar, TrendingUp, Brain, BarChart3, Smile, Frown, Meh, Heart, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Mood = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentMood, setCurrentMood] = useState(7);
  const [energy, setEnergy] = useState(6);
  const [notes, setNotes] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const moodData = [
    { date: "2024-01-10", mood: 8, energy: 7, productivity: 85, notes: "يوم رائع! أنجزت مهامي بسهولة" },
    { date: "2024-01-11", mood: 6, energy: 5, productivity: 70, notes: "شعور بالتعب قليلاً" },
    { date: "2024-01-12", mood: 9, energy: 9, productivity: 95, notes: "في أفضل حالاتي! طاقة عالية جداً" },
    { date: "2024-01-13", mood: 7, energy: 6, productivity: 80, notes: "يوم جيد ومتوازن" },
    { date: "2024-01-14", mood: 5, energy: 4, productivity: 60, notes: "صعوبة في التركيز" },
    { date: "2024-01-15", mood: 8, energy: 8, productivity: 88, notes: "أشعر بالحماس والإنجاز" },
  ];

  const weeklyAverage = {
    mood: moodData.reduce((sum, day) => sum + day.mood, 0) / moodData.length,
    energy: moodData.reduce((sum, day) => sum + day.energy, 0) / moodData.length,
    productivity: moodData.reduce((sum, day) => sum + day.productivity, 0) / moodData.length,
  };

  const moodEmojis = [
    { value: 1, emoji: "😰", label: "سيء جداً", color: "text-red-500" },
    { value: 2, emoji: "😔", label: "سيء", color: "text-red-400" },
    { value: 3, emoji: "😕", label: "ليس جيد", color: "text-orange-500" },
    { value: 4, emoji: "😐", label: "مقبول", color: "text-yellow-500" },
    { value: 5, emoji: "🙂", label: "جيد", color: "text-yellow-400" },
    { value: 6, emoji: "😊", label: "جيد جداً", color: "text-green-400" },
    { value: 7, emoji: "😄", label: "ممتاز", color: "text-green-500" },
    { value: 8, emoji: "😁", label: "رائع", color: "text-blue-400" },
    { value: 9, emoji: "🤩", label: "مذهل", color: "text-blue-500" },
    { value: 10, emoji: "🥳", label: "في القمة", color: "text-purple-500" },
  ];

  const getMoodEmoji = (value: number) => {
    const mood = moodEmojis.find(m => m.value === Math.round(value));
    return mood || moodEmojis[4];
  };

  const getMoodColor = (value: number) => {
    if (value >= 8) return "bg-green-500/20 border-green-500/40";
    if (value >= 6) return "bg-blue-500/20 border-blue-500/40";
    if (value >= 4) return "bg-yellow-500/20 border-yellow-500/40";
    return "bg-red-500/20 border-red-500/40";
  };

  const getCorrelationInsight = () => {
    const moodProductivityCorr = moodData.reduce((sum, day) => 
      sum + (day.mood * day.productivity), 0) / moodData.length;
    
    if (moodProductivityCorr > 600) {
      return {
        title: "ارتباط قوي إيجابي",
        description: "مزاجك يؤثر بشكل كبير على إنتاجيتك",
        color: "text-green-400",
        suggestion: "حافظ على الأنشطة التي تحسن مزاجك"
      };
    }
    return {
      title: "ارتباط متوسط",
      description: "هناك تأثير متوسط للمزاج على الإنتاجية",
      color: "text-blue-400",
      suggestion: "ركز على تقنيات إدارة المزاج"
    };
  };

  const correlation = getCorrelationInsight();

  return (
    <div className="min-h-screen bg-background p-3 sm:p-6 rtl">
      <div className="max-w-7xl mx-auto space-y-3 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-ai bg-clip-text text-transparent">
              تتبع المزاج والطاقة
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">افهم حالتك النفسية وعلاقتها بالإنتاجية</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-xs sm:text-sm h-8 sm:h-10" onClick={() => setShowMobileFilters(!showMobileFilters)}>
              <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
              فلتر
            </Button>
            <Button className="bg-gradient-ai hover:opacity-90 text-xs sm:text-sm h-8 sm:h-10">
              <Plus className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
              تسجيل سريع
            </Button>
          </div>
        </div>

        {/* Mobile Filters */}
        {showMobileFilters && (
          <div className="sm:hidden p-3 bg-muted/30 rounded-lg">
            <p className="text-xs font-medium mb-2">تصفية السجلات</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">الكل</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">هذا الأسبوع</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">هذا الشهر</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">مزاج مرتفع</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">مزاج منخفض</Badge>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">متوسط المزاج</p>
                  <p className="text-xl sm:text-2xl font-bold">{weeklyAverage.mood.toFixed(1)}/10</p>
                </div>
                <div className="text-xl sm:text-2xl">{getMoodEmoji(weeklyAverage.mood).emoji}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">متوسط الطاقة</p>
                  <p className="text-xl sm:text-2xl font-bold">{weeklyAverage.energy.toFixed(1)}/10</p>
                </div>
                <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 border-green-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">متوسط الإنتاجية</p>
                  <p className="text-xl sm:text-2xl font-bold">{weeklyAverage.productivity.toFixed(0)}%</p>
                </div>
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">أيام التتبع</p>
                  <p className="text-xl sm:text-2xl font-bold">{moodData.length}</p>
                </div>
                <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-6">
          {/* Today's Check-in */}
          <Card className="lg:col-span-1">
            <CardHeader className="px-3 py-2 sm:px-6 sm:py-4">
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                تسجيل اليوم
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Mood Input */}
              <div className="space-y-3">
                <label className="text-sm font-medium">كيف تشعر اليوم؟</label>
                <div className="text-center">
                  <div className="text-6xl mb-2">{getMoodEmoji(currentMood).emoji}</div>
                  <p className={`text-sm font-medium ${getMoodEmoji(currentMood).color}`}>
                    {getMoodEmoji(currentMood).label}
                  </p>
                </div>
                <Slider
                  value={[currentMood]}
                  onValueChange={(value) => setCurrentMood(value[0])}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>سيء</span>
                  <span>ممتاز</span>
                </div>
              </div>

              {/* Energy Input */}
              <div className="space-y-3">
                <label className="text-sm font-medium">مستوى الطاقة</label>
                <div className="text-center">
                  <div className="text-2xl mb-2">⚡</div>
                  <p className="text-sm font-medium">{energy}/10</p>
                </div>
                <Slider
                  value={[energy]}
                  onValueChange={(value) => setEnergy(value[0])}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>منخفض</span>
                  <span>عالي</span>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-3">
                <label className="text-sm font-medium">ملاحظات (اختيارية)</label>
                <Textarea
                  placeholder="كيف كان يومك؟ ما الذي أثر على مزاجك؟"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[80px]"
                />
              </div>

              <Button className="w-full bg-gradient-ai hover:opacity-90">
                حفظ التسجيل
              </Button>
            </CardContent>
          </Card>

          {/* Mood Calendar & Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Insights */}
            <Card className="bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 border-primary/20">
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="p-3 rounded-full bg-gradient-ai">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 w-full">
                    <h3 className="font-semibold mb-2">تحليل ذكي للمزاج</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                      <div className="bg-glass rounded-lg p-3">
                        <p className="text-sm font-medium mb-1 flex items-center gap-1">
                          <BarChart3 className="w-3 h-3" />
                          {correlation.title}
                        </p>
                        <p className="text-xs text-muted-foreground">{correlation.description}</p>
                      </div>
                      <div className="bg-glass rounded-lg p-3">
                        <p className="text-sm font-medium mb-1">💡 نصيحة</p>
                        <p className="text-xs text-muted-foreground">{correlation.suggestion}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mood History */}
            <Tabs defaultValue="week" className="w-full">
              <TabsList className="grid w-full max-w-xs mx-auto grid-cols-3">
                <TabsTrigger value="week">الأسبوع</TabsTrigger>
                <TabsTrigger value="month">الشهر</TabsTrigger>
                <TabsTrigger value="year">السنة</TabsTrigger>
              </TabsList>

              <TabsContent value="week">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      آخر 7 أيام
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {moodData.slice(-7).map((day, index) => (
                      <div key={day.date} className={`p-4 rounded-lg border ${getMoodColor(day.mood)}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">{getMoodEmoji(day.mood).emoji}</div>
                            <div>
                              <p className="font-medium">
                                {new Date(day.date).toLocaleDateString('ar-SA', { 
                                  weekday: 'long', 
                                  month: 'short', 
                                  day: 'numeric' 
                                })}
                              </p>
                              <p className="text-sm text-muted-foreground">{day.notes}</p>
                            </div>
                          </div>
                          <div className="text-left space-y-1">
                            <Badge variant="outline" className="text-xs">
                              مزاج: {day.mood}/10
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              طاقة: {day.energy}/10
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              إنتاجية: {day.productivity}%
                            </Badge>
                          </div>
                        </div>
                        
                        {/* Mini chart visualization */}
                        <div className="flex items-center gap-4 mt-3">
                          <div className="flex-1">
                            <div className="text-xs text-muted-foreground mb-1">المزاج</div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all mood-progress"
                                style={{
                                  '--mood-percentage': `${day.mood * 10}%`
                                } as React.CSSProperties}
                              />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="text-xs text-muted-foreground mb-1">الطاقة</div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full transition-all energy-progress"
                                style={{
                                  '--energy-percentage': `${day.energy * 10}%`
                                } as React.CSSProperties}
                              />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="text-xs text-muted-foreground mb-1">الإنتاجية</div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-green-500 to-cyan-500 rounded-full transition-all productivity-progress"
                                style={{
                                  '--productivity-percentage': `${day.productivity}%`
                                } as React.CSSProperties}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="month">
                <Card>
                  <CardHeader>
                    <CardTitle>عرض التقويم</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      {['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'].map(day => (
                        <div key={day} className="text-center text-sm font-medium p-2">
                          {day}
                        </div>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-7 gap-2">
                      {Array.from({ length: 35 }, (_, i) => {
                        const day = i - 6;
                        const isCurrentMonth = day > 0 && day <= 31;
                        const dayData = moodData.find(d => 
                          new Date(d.date).getDate() === day
                        );
                        
                        return (
                          <div
                            key={i}
                            className={`h-12 border rounded-lg flex items-center justify-center text-sm cursor-pointer transition-all ${
                              isCurrentMonth ? 'hover:bg-accent' : 'text-muted-foreground bg-muted/30'
                            } ${dayData ? getMoodColor(dayData.mood) : ''}`}
                          >
                            {isCurrentMonth && (
                              <div className="text-center">
                                <div>{day}</div>
                                {dayData && (
                                  <div className="text-xs">{getMoodEmoji(dayData.mood).emoji}</div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="year">
                <Card>
                  <CardHeader>
                    <CardTitle>إحصائيات سنوية</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-lg">
                        <div className="text-2xl mb-2">😊</div>
                        <div className="text-sm text-muted-foreground">أفضل مزاج</div>
                        <div className="text-xl font-bold">9/10</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-lg">
                        <div className="text-2xl mb-2">⚡</div>
                        <div className="text-sm text-muted-foreground">أعلى طاقة</div>
                        <div className="text-xl font-bold">9/10</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg">
                        <div className="text-2xl mb-2">📈</div>
                        <div className="text-sm text-muted-foreground">أيام التتبع</div>
                        <div className="text-xl font-bold">128</div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-medium">الاتجاهات الشهرية</h4>
                      <div className="space-y-3">
                        {['يناير', 'ديسمبر', 'نوفمبر'].map((month, index) => (
                          <div key={month} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                            <span className="font-medium">{month}</span>
                            <div className="flex items-center gap-4">
                              <span className="text-sm">مزاج: {(7.5 + index * 0.3).toFixed(1)}</span>
                              <span className="text-sm">طاقة: {(6.8 + index * 0.2).toFixed(1)}</span>
                              <span className="text-sm">إنتاجية: {(82 + index * 3)}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mood;