import { useState } from "react";
import { Calendar as CalendarIcon, Plus, ChevronLeft, ChevronRight, Clock, Video, MapPin, Users, Brain, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/i18n";

type CalendarEventType = "meeting" | "focus" | "learning";
type CalendarEventSource = "google" | "motivai" | "external";

type CalendarEvent = {
  id: number;
  title: string;
  time: string;
  date: string;
  type: CalendarEventType;
  source: CalendarEventSource;
  attendees?: number;
  location?: string;
  priority?: string;
  duration?: string;
  aiOptimized?: boolean;
  online?: boolean;
};

const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  type CalendarView = "month" | "week" | "day";
  const [view, setView] = useState<CalendarView>("month");
  const { t, dir, isRTL, language } = useLanguage();

  const isCalendarView = (v: string): v is CalendarView => v === "month" || v === "week" || v === "day";

  const locale = language === 'ar' ? 'ar-SA' : 'en-US';
  const formatFullDate = (date: Date) =>
    new Intl.DateTimeFormat(locale, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);

  const formatMonthYear = (date: Date) =>
    new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(date);

  const formatMonthDay = (date: Date) =>
    new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' }).format(date);

  const events: CalendarEvent[] = [
    {
      id: 1,
      title: t('calendar.sampleEvents.devTeamMeeting'),
      time: "09:00 - 10:30",
      date: "2024-01-15",
      type: "meeting",
      source: "google",
      attendees: 5,
      location: t('calendar.sampleEvents.meetingRoomA'),
      priority: t('calendar.sampleEvents.highPriority')
    },
    {
      id: 2,
      title: t('calendar.sampleEvents.aiArticle'),
      time: "11:00 - 14:00",
      date: "2024-01-15",
      type: "focus",
      source: "motivai",
      duration: t('calendar.sampleEvents.threeHours'),
      aiOptimized: true
    },
    {
      id: 3,
      title: t('calendar.sampleEvents.clientLunch'),
      time: "12:30 - 14:00",
      date: "2024-01-15",
      type: "meeting",
      source: "google",
      location: t('calendar.sampleEvents.palmRestaurant')
    },
    {
      id: 4,
      title: t('calendar.sampleEvents.clientProjectReview'),
      time: "15:00 - 17:00",
      date: "2024-01-15",
      type: "focus",
      source: "motivai",
      duration: t('calendar.sampleEvents.twoHours'),
      aiOptimized: true
    },
    {
      id: 5,
      title: t('calendar.sampleEvents.reactWebinar'),
      time: "19:00 - 20:30",
      date: "2024-01-15",
      type: "learning",
      source: "external",
      online: true
    }
  ];

  // Aug 1, 2021 is a Sunday; used only to generate localized weekday names.
  const weekDays = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(new Date(2021, 7, 1 + i))
  );
  const timeSlots = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`);

  const weekStart = new Date(selectedDate);
  weekStart.setDate(selectedDate.getDate() - selectedDate.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const getEventColor = (event: CalendarEvent) => {
    if (event.source === 'motivai') return 'bg-gradient-ai/20 border-primary/40';
    if (event.type === 'meeting') return 'bg-blue-500/20 border-blue-500/40';
    if (event.type === 'learning') return 'bg-purple-500/20 border-purple-500/40';
    return 'bg-muted border-border';
  };

  const getEventIcon = (event: CalendarEvent) => {
    if (event.type === 'meeting') return <Users className="w-3 h-3" />;
    if (event.type === 'focus') return <Brain className="w-3 h-3" />;
    if (event.type === 'learning') return <Video className="w-3 h-3" />;
    return <CalendarIcon className="w-3 h-3" />;
  };

  return (
    <div className={`min-h-screen bg-background p-6 ${isRTL ? 'rtl' : 'ltr'}`} dir={dir}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-ai bg-clip-text text-transparent">
              {t('calendar.smartTitle')}
            </h1>
            <p className="text-muted-foreground">{t('calendar.smartSubtitle')}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <Settings className="w-4 h-4" />
            </Button>
            <Button className="bg-gradient-ai hover:opacity-90">
              <Plus className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {t('calendar.newEvent')}
            </Button>
          </div>
        </div>

        {/* AI Smart Scheduling Card */}
        <Card className="bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gradient-ai">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-2">{t('calendar.ai.title')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-glass rounded-lg p-3">
                    <p className="text-sm font-medium mb-1">{t('calendar.ai.autoSuggestTitle')}</p>
                    <p className="text-xs text-muted-foreground">{t('calendar.ai.autoSuggestDesc')}</p>
                    <Button size="sm" variant="outline" className="mt-2 w-full">
                      {t('calendar.ai.autoSchedule')}
                    </Button>
                  </div>
                  <div className="bg-glass rounded-lg p-3">
                    <p className="text-sm font-medium mb-1">{t('calendar.ai.idealFocusTitle')}</p>
                    <p className="text-xs text-muted-foreground">{t('calendar.ai.idealFocusDesc')}</p>
                    <Button size="sm" variant="outline" className="mt-2 w-full">
                      {t('calendar.ai.bookNow')}
                    </Button>
                  </div>
                  <div className="bg-glass rounded-lg p-3">
                    <p className="text-sm font-medium mb-1">{t('calendar.ai.schedulingEfficiencyTitle')}</p>
                    <p className="text-xs text-muted-foreground">{t('calendar.ai.schedulingEfficiencyDesc')}</p>
                    <Button size="sm" variant="outline" className="mt-2 w-full">
                      {t('calendar.ai.improve')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Mini Calendar & Controls */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{t('calendar.title')}</CardTitle>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  className="rounded-md"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t('calendar.quickView')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button 
                  variant={view === 'day' ? 'default' : 'outline'} 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => setView('day')}
                >
                  {t('calendar.views.day')}
                </Button>
                <Button 
                  variant={view === 'week' ? 'default' : 'outline'} 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => setView('week')}
                >
                  {t('calendar.views.week')}
                </Button>
                <Button 
                  variant={view === 'month' ? 'default' : 'outline'} 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => setView('month')}
                >
                  {t('calendar.views.month')}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {t('calendar.todayStats.title')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">{t('calendar.todayStats.events')}</span>
                  <span className="font-medium">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">{t('calendar.todayStats.focusHours')}</span>
                  <span className="font-medium">5h</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">{t('calendar.todayStats.meetings')}</span>
                  <span className="font-medium">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">{t('calendar.todayStats.freeTime')}</span>
                  <span className="font-medium text-success">3h</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Calendar View */}
          <div className="lg:col-span-3">
            <Tabs
              value={view}
              onValueChange={(v) => {
                if (isCalendarView(v)) setView(v);
              }}
              className="w-full"
            >
              <TabsList className="grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="day">{t('calendar.day')}</TabsTrigger>
                <TabsTrigger value="week">{t('calendar.week')}</TabsTrigger>
                <TabsTrigger value="month">{t('calendar.month')}</TabsTrigger>
              </TabsList>

              <TabsContent value="day" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{formatFullDate(selectedDate)}</span>
                      <Badge variant="outline" className="bg-gradient-ai/20">
                        {t('calendar.eventsCount', { count: events.length })}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {events.map((event) => (
                      <div
                        key={event.id}
                        className={`p-4 rounded-lg border transition-all hover:shadow-medium cursor-pointer ${getEventColor(event)}`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <div className="p-1.5 rounded-full bg-background/80">
                              {getEventIcon(event)}
                            </div>
                            <div>
                              <h4 className="font-medium">{event.title}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {event.time}
                                </span>
                                {event.location && (
                                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    {event.location}
                                  </span>
                                )}
                                {event.online && (
                                  <Badge variant="outline" className="text-xs">
                                    {t('calendar.online')}
                                  </Badge>
                                )}
                              </div>
                              {event.aiOptimized && (
                                <div className="flex items-center gap-1 mt-2">
                                  <Brain className="w-3 h-3 text-primary" />
                                  <span className="text-xs text-primary">{t('calendar.aiOptimized')}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className={isRTL ? 'text-right' : 'text-left'}>
                            <Badge 
                              variant={event.source === 'motivai' ? 'default' : 'outline'}
                              className="text-xs"
                            >
                              {event.source === 'motivai'
                                ? t('calendar.sources.motivai')
                                : event.source === 'google'
                                  ? t('calendar.sources.google')
                                  : t('calendar.sources.external')}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="week">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{t('calendar.weekOf', { start: formatMonthDay(weekStart), end: formatMonthDay(weekEnd) })}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-8 gap-1">
                      {/* Time Header */}
                      <div className="text-center text-sm font-medium p-2"></div>
                      {weekDays.map((day) => (
                        <div key={day} className="text-center text-sm font-medium p-2 border-b">
                          {day}
                        </div>
                      ))}
                      
                      {/* Time Grid */}
                      {timeSlots.slice(8, 20).map((time) => (
                        <div key={time} className="contents">
                          <div className="text-xs text-muted-foreground p-2 border-l text-left">
                            {time}
                          </div>
                          {weekDays.map((day, dayIndex) => (
                            <div 
                              key={`${day}-${time}`} 
                              className="h-12 border border-border/50 hover:bg-accent/50 cursor-pointer relative"
                            >
                              {/* Sample events for Monday */}
                              {dayIndex === 1 && time === '09:00' && (
                                <div className="absolute inset-0 bg-blue-500/20 border border-blue-500/40 rounded p-1">
                                  <div className="text-xs font-medium truncate">{t('calendar.samples.teamMeeting')}</div>
                                </div>
                              )}
                              {dayIndex === 1 && time === '11:00' && (
                                <div className="absolute inset-0 bg-gradient-ai/20 border border-primary/40 rounded p-1">
                                  <div className="text-xs font-medium truncate">{t('calendar.samples.writeArticle')}</div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="month">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{formatMonthYear(selectedDate)}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-7 gap-1">
                      {weekDays.map((day) => (
                        <div key={day} className="text-center text-sm font-medium p-2 border-b">
                          {day}
                        </div>
                      ))}
                      
                      {/* Calendar Days */}
                      {Array.from({ length: 35 }, (_, i) => {
                        const day = i - 6; // Adjust for starting day
                        const isCurrentMonth = day > 0 && day <= 31;
                        const isToday = day === 15;
                        const hasEvents = day === 15;
                        
                        return (
                          <div
                            key={i}
                            className={`h-24 border border-border/50 p-1 cursor-pointer hover:bg-accent/50 ${
                              isCurrentMonth ? '' : 'text-muted-foreground bg-muted/30'
                            } ${isToday ? 'bg-primary/10 border-primary' : ''}`}
                          >
                            {isCurrentMonth && (
                              <>
                                <div className="text-sm font-medium">{day}</div>
                                {hasEvents && (
                                  <div className="space-y-1 mt-1">
                                    <div className="text-xs bg-blue-500/20 rounded px-1 truncate">
                                      {t('calendar.samples.meeting')}
                                    </div>
                                    <div className="text-xs bg-gradient-ai/20 rounded px-1 truncate">
                                      {t('calendar.samples.focus')}
                                    </div>
                                    <div className="text-xs text-muted-foreground">+3</div>
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Google Calendar Integration Status */}
        <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-success/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="font-medium">{t('calendar.integration.connectedWithGoogle')}</span>
                <span className="text-sm text-muted-foreground">{t('calendar.integration.lastSync')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  {t('calendar.integration.resync')}
                </Button>
                <Button variant="outline" size="sm">
                  {t('calendar.integration.settings')}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CalendarPage;