import { useState, type CSSProperties } from "react";
import { Plus, Calendar, TrendingUp, Brain, BarChart3, Heart, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/i18n";

const Mood = () => {
  const [currentMood, setCurrentMood] = useState(7);
  const [energy, setEnergy] = useState(6);
  const [notes, setNotes] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const { t, dir, isRTL, language } = useLanguage();

  const locale = language === 'ar' ? 'ar-SA' : language === 'fr' ? 'fr-FR' : 'en-US';
  // Aug 1, 2021 is a Sunday; used only to generate localized weekday names.
  const weekDayNamesLong = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(new Date(2021, 7, 1 + i))
  );

  const formatWeekDayDate = (dateString: string) =>
    new Intl.DateTimeFormat(locale, { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date(dateString));

  const moodData = [
    { date: "2024-01-10", mood: 8, energy: 7, productivity: 85, notes: t('mood.sampleNotes.greatDay') },
    { date: "2024-01-11", mood: 6, energy: 5, productivity: 70, notes: t('mood.sampleNotes.bitTired') },
    { date: "2024-01-12", mood: 9, energy: 9, productivity: 95, notes: t('mood.sampleNotes.bestState') },
    { date: "2024-01-13", mood: 7, energy: 6, productivity: 80, notes: t('mood.sampleNotes.goodBalanced') },
    { date: "2024-01-14", mood: 5, energy: 4, productivity: 60, notes: t('mood.sampleNotes.hardToFocus') },
    { date: "2024-01-15", mood: 8, energy: 8, productivity: 88, notes: t('mood.sampleNotes.excitedAchievement') },
  ];

  const weeklyAverage = {
    mood: moodData.reduce((sum, day) => sum + day.mood, 0) / moodData.length,
    energy: moodData.reduce((sum, day) => sum + day.energy, 0) / moodData.length,
    productivity: moodData.reduce((sum, day) => sum + day.productivity, 0) / moodData.length,
  };

  const moodEmojis = [
    { value: 1, emoji: "😰", labelKey: "mood.moodLevels.veryBad", color: "text-red-500" },
    { value: 2, emoji: "😔", labelKey: "mood.moodLevels.bad", color: "text-red-400" },
    { value: 3, emoji: "😕", labelKey: "mood.moodLevels.notGood", color: "text-orange-500" },
    { value: 4, emoji: "😐", labelKey: "mood.moodLevels.okay", color: "text-yellow-500" },
    { value: 5, emoji: "🙂", labelKey: "mood.moodLevels.good", color: "text-yellow-400" },
    { value: 6, emoji: "😊", labelKey: "mood.moodLevels.veryGood", color: "text-green-400" },
    { value: 7, emoji: "😄", labelKey: "mood.moodLevels.excellent", color: "text-green-500" },
    { value: 8, emoji: "😁", labelKey: "mood.moodLevels.great", color: "text-blue-400" },
    { value: 9, emoji: "🤩", labelKey: "mood.moodLevels.amazing", color: "text-blue-500" },
    { value: 10, emoji: "🥳", labelKey: "mood.moodLevels.onTop", color: "text-purple-500" },
  ] as const;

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
        title: t('mood.correlation.strong.title'),
        description: t('mood.correlation.strong.description'),
        color: "text-green-400",
        suggestion: t('mood.correlation.strong.suggestion')
      };
    }
    return {
      title: t('mood.correlation.moderate.title'),
      description: t('mood.correlation.moderate.description'),
      color: "text-blue-400",
      suggestion: t('mood.correlation.moderate.suggestion')
    };
  };

  const correlation = getCorrelationInsight();

  return (
    <div dir={dir} className={`min-h-screen bg-background p-3 sm:p-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-7xl mx-auto space-y-3 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-ai bg-clip-text text-transparent">
              {t('mood.headerTitle')}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">{t('mood.headerSubtitle')}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-xs sm:text-sm h-8 sm:h-10" onClick={() => setShowMobileFilters(!showMobileFilters)}>
              <BarChart3 className={`w-3 h-3 sm:w-4 sm:h-4 ${isRTL ? 'mr-1 sm:mr-2' : 'ml-1 sm:ml-2'}`} />
              {t('common.filter')}
            </Button>
            <Button className="bg-gradient-ai hover:opacity-90 text-xs sm:text-sm h-8 sm:h-10">
              <Plus className={`w-3 h-3 sm:w-4 sm:h-4 ${isRTL ? 'mr-1 sm:mr-2' : 'ml-1 sm:ml-2'}`} />
              {t('mood.quickLog')}
            </Button>
          </div>
        </div>

        {/* Mobile Filters */}
        {showMobileFilters && (
          <div className="sm:hidden p-3 bg-muted/30 rounded-lg">
            <p className="text-xs font-medium mb-2">{t('mood.filters.title')}</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">{t('mood.filters.all')}</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">{t('mood.filters.thisWeek')}</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">{t('mood.filters.thisMonth')}</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">{t('mood.filters.highMood')}</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">{t('mood.filters.lowMood')}</Badge>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{t('mood.stats.avgMood')}</p>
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
                  <p className="text-xs sm:text-sm text-muted-foreground">{t('mood.stats.avgEnergy')}</p>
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
                  <p className="text-xs sm:text-sm text-muted-foreground">{t('mood.stats.avgProductivity')}</p>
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
                  <p className="text-xs sm:text-sm text-muted-foreground">{t('mood.stats.trackingDays')}</p>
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
                {t('mood.today.title')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Mood Input */}
              <div className="space-y-3">
                <label className="text-sm font-medium">{t('mood.today.howFeel')}</label>
                <div className="text-center">
                  <div className="text-6xl mb-2">{getMoodEmoji(currentMood).emoji}</div>
                  <p className={`text-sm font-medium ${getMoodEmoji(currentMood).color}`}>
                    {t(getMoodEmoji(currentMood).labelKey)}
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
                  <span>{t('mood.scale.bad')}</span>
                  <span>{t('mood.scale.excellent')}</span>
                </div>
              </div>

              {/* Energy Input */}
              <div className="space-y-3">
                <label className="text-sm font-medium">{t('mood.today.energyLevel')}</label>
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
                  <span>{t('mood.scale.low')}</span>
                  <span>{t('mood.scale.high')}</span>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-3">
                <label className="text-sm font-medium">{t('mood.today.notesOptional')}</label>
                <Textarea
                  placeholder={t('mood.today.notesPlaceholder')}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[80px]"
                />
              </div>

              <Button className="w-full bg-gradient-ai hover:opacity-90">{t('mood.today.saveEntry')}</Button>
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
                    <h3 className="font-semibold mb-2">{t('mood.ai.title')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                      <div className="bg-glass rounded-lg p-3">
                        <p className="text-sm font-medium mb-1 flex items-center gap-1">
                          <BarChart3 className="w-3 h-3" />
                          {correlation.title}
                        </p>
                        <p className="text-xs text-muted-foreground">{correlation.description}</p>
                      </div>
                      <div className="bg-glass rounded-lg p-3">
                        <p className="text-sm font-medium mb-1">{t('mood.ai.tipLabel')}</p>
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
                <TabsTrigger value="week">{t('mood.tabs.week')}</TabsTrigger>
                <TabsTrigger value="month">{t('mood.tabs.month')}</TabsTrigger>
                <TabsTrigger value="year">{t('mood.tabs.year')}</TabsTrigger>
              </TabsList>

              <TabsContent value="week">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      {t('mood.history.last7Days')}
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
                                {formatWeekDayDate(day.date)}
                              </p>
                              <p className="text-sm text-muted-foreground">{day.notes}</p>
                            </div>
                          </div>
                          <div className="text-left space-y-1">
                            <Badge variant="outline" className="text-xs">
                              {t('mood.history.badges.mood', { value: day.mood })}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {t('mood.history.badges.energy', { value: day.energy })}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {t('mood.history.badges.productivity', { value: day.productivity })}
                            </Badge>
                          </div>
                        </div>
                        
                        {/* Mini chart visualization */}
                        <div className="flex items-center gap-4 mt-3">
                          <div className="flex-1">
                            <div className="text-xs text-muted-foreground mb-1">{t('mood.history.mini.mood')}</div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all mood-progress"
                                style={{
                                  '--mood-percentage': `${day.mood * 10}%`
                                } as CSSProperties}
                              />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="text-xs text-muted-foreground mb-1">{t('mood.history.mini.energy')}</div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full transition-all energy-progress"
                                style={{
                                  '--energy-percentage': `${day.energy * 10}%`
                                } as CSSProperties}
                              />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="text-xs text-muted-foreground mb-1">{t('mood.history.mini.productivity')}</div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-green-500 to-cyan-500 rounded-full transition-all productivity-progress"
                                style={{
                                  '--productivity-percentage': `${day.productivity}%`
                                } as CSSProperties}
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
                    <CardTitle>{t('mood.history.calendarView')}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      {weekDayNamesLong.map(day => (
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
                    <CardTitle>{t('mood.year.title')}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-lg">
                        <div className="text-2xl mb-2">😊</div>
                        <div className="text-sm text-muted-foreground">{t('mood.year.bestMood')}</div>
                        <div className="text-xl font-bold">9/10</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-lg">
                        <div className="text-2xl mb-2">⚡</div>
                        <div className="text-sm text-muted-foreground">{t('mood.year.highestEnergy')}</div>
                        <div className="text-xl font-bold">9/10</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg">
                        <div className="text-2xl mb-2">📈</div>
                        <div className="text-sm text-muted-foreground">{t('mood.year.trackingDays')}</div>
                        <div className="text-xl font-bold">128</div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-medium">{t('mood.year.monthlyTrends')}</h4>
                      <div className="space-y-3">
                        {[0, 11, 10].map((monthIndex, index) => {
                          const monthName = new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2024, monthIndex, 1));
                          return (
                          <div key={monthIndex} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                            <span className="font-medium">{monthName}</span>
                            <div className="flex items-center gap-4">
                              <span className="text-sm">{t('mood.year.row.mood')}: {(7.5 + index * 0.3).toFixed(1)}</span>
                              <span className="text-sm">{t('mood.year.row.energy')}: {(6.8 + index * 0.2).toFixed(1)}</span>
                              <span className="text-sm">{t('mood.year.row.productivity')}: {(82 + index * 3)}%</span>
                            </div>
                          </div>
                        );
                        })}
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