import { useState, useEffect, useRef } from 'react';
import { Brain, Send, Sparkles, BarChart, Calendar, Target, X, Clock } from 'lucide-react';
import './AIAssistant.css';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import aiAssistantService, {
  AssistantMessage,
  ProductivityAnalysis,
  MoodAnalysis,
  GoalBreakdown,
  useAIAssistantStore
} from '@/services/aiAssistantService';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [activeTab, setActiveTab] = useState('chat');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const {
    messages,
    addMessage,
    productivityAnalysis,
    moodAnalysis,
    goalBreakdowns,
    setProductivityAnalysis,
    setMoodAnalysis,
    isAnalyzing,
    setIsAnalyzing
  } = useAIAssistantStore();
  
  const { toast } = useToast();
  
  // تمرير إلى أسفل عند إضافة رسائل جديدة
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  // الحصول على اقتراح عند فتح المساعد
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      handleGetSuggestion();
    }
  }, [isOpen, messages.length]);
  
  // جلب التحليلات عند تغيير التبويب
  useEffect(() => {
    if (activeTab === 'productivity' && !productivityAnalysis) {
      handleGetProductivityAnalysis();
    } else if (activeTab === 'mood' && !moodAnalysis) {
      handleGetMoodAnalysis();
    }
  }, [activeTab, productivityAnalysis, moodAnalysis]);
  
  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;
    
    // إضافة رسالة المستخدم
    const userMessage: AssistantMessage = {
      id: `user-${Date.now()}`,
      content: inputMessage,
      type: 'text',
      timestamp: new Date()
    };
    addMessage(userMessage);
    setInputMessage('');
    
    try {
      setIsLoading(true);
      const response = await aiAssistantService.sendMessage(inputMessage);
      addMessage(response);
    } catch (error) {
      console.error('فشل في إرسال الرسالة:', error);
      toast({
        title: 'خطأ',
        description: 'فشل في إرسال الرسالة. يرجى المحاولة مرة أخرى.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleGetSuggestion = async () => {
    try {
      setIsLoading(true);
      const suggestion = await aiAssistantService.getSuggestion();
      addMessage(suggestion);
    } catch (error) {
      console.error('فشل في الحصول على اقتراح:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleGetProductivityAnalysis = async () => {
    try {
      setIsAnalyzing(true);
      const analysis = await aiAssistantService.getProductivityAnalysis();
      setProductivityAnalysis(analysis);
    } catch (error) {
      console.error('فشل في الحصول على تحليل الإنتاجية:', error);
      toast({
        title: 'خطأ',
        description: 'فشل في الحصول على تحليل الإنتاجية. يرجى المحاولة مرة أخرى.',
        variant: 'destructive',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  const handleGetMoodAnalysis = async () => {
    try {
      setIsAnalyzing(true);
      const analysis = await aiAssistantService.getMoodAnalysis();
      setMoodAnalysis(analysis);
    } catch (error) {
      console.error('فشل في الحصول على تحليل المزاج:', error);
      toast({
        title: 'خطأ',
        description: 'فشل في الحصول على تحليل المزاج. يرجى المحاولة مرة أخرى.',
        variant: 'destructive',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  const renderMessageContent = (message: AssistantMessage) => {
    switch (message.type) {
      case 'suggestion':
        return (
          <div className="flex items-start gap-2">
            <Sparkles className="h-4 w-4 mt-1 text-yellow-500" />
            <p>{message.content}</p>
          </div>
        );
      case 'analysis':
        return (
          <div className="flex items-start gap-2">
            <BarChart className="h-4 w-4 mt-1 text-blue-500" />
            <p>{message.content}</p>
          </div>
        );
      case 'motivation':
        return (
          <div className="flex items-start gap-2">
            <Target className="h-4 w-4 mt-1 text-green-500" />
            <p>{message.content}</p>
          </div>
        );
      default:
        return <p>{message.content}</p>;
    }
  };
  
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('ar-EG', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };
  
  return (
    <>
      {/* زر المساعد الذكي */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 h-14 w-14 rounded-full bg-gradient-ai shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <Brain className="h-6 w-6 text-white" />
      </Button>
      
      {/* نافذة المساعد الذكي */}
      {isOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 rtl">
          <Card className="w-full max-w-2xl h-[80vh] flex flex-col shadow-xl border-primary/20">
            <CardHeader className="pb-2 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-gradient-ai rounded-lg flex items-center justify-center">
                    <Brain className="h-5 w-5 text-white" />
                  </div>
                  <CardTitle>المساعد الذكي</CardTitle>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            
            <Tabs defaultValue="chat" value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
              <div className="border-b px-4">
                <TabsList className="h-10 bg-transparent">
                  <TabsTrigger value="chat" className="data-[state=active]:bg-accent">
                    المحادثة
                  </TabsTrigger>
                  <TabsTrigger value="productivity" className="data-[state=active]:bg-accent">
                    الإنتاجية
                  </TabsTrigger>
                  <TabsTrigger value="mood" className="data-[state=active]:bg-accent">
                    المزاج
                  </TabsTrigger>
                  <TabsTrigger value="goals" className="data-[state=active]:bg-accent">
                    الأهداف
                  </TabsTrigger>
                </TabsList>
              </div>
              
              {/* تبويب المحادثة */}
              <TabsContent value="chat" className="flex-1 flex flex-col p-0 m-0">
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.id.startsWith('user') ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-3 ${message.id.startsWith('user')
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'}`}
                        >
                          {renderMessageContent(message)}
                          <div className="text-xs mt-1 opacity-70 text-left">
                            {formatTime(message.timestamp)}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
                
                <CardFooter className="border-t p-3">
                  <div className="flex w-full gap-2">
                    <Input
                      placeholder="اكتب رسالتك هنا..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      disabled={isLoading}
                      className="flex-1"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={isLoading || !inputMessage.trim()}
                    >
                      {isLoading ? (
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleGetSuggestion}
                      disabled={isLoading}
                      title="الحصول على اقتراح"
                    >
                      <Sparkles className="h-4 w-4" />
                    </Button>
                  </div>
                </CardFooter>
              </TabsContent>
              
              {/* تبويب الإنتاجية */}
              <TabsContent value="productivity" className="flex-1 p-0 m-0">
                <ScrollArea className="h-full p-4">
                  {isAnalyzing ? (
                    <div className="h-full flex flex-col items-center justify-center">
                      <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent mb-4" />
                      <p className="text-muted-foreground">جاري تحليل بيانات الإنتاجية...</p>
                    </div>
                  ) : productivityAnalysis ? (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">معدل إكمال المهام</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-col items-center">
                              <div className="relative h-32 w-32 flex items-center justify-center">
                                <svg className="h-full w-full" viewBox="0 0 100 100">
                                  <circle
                                    className="text-muted-foreground/20"
                                    strokeWidth="8"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="40"
                                    cx="50"
                                    cy="50"
                                  />
                                  <circle
                                    className="text-primary"
                                    strokeWidth="8"
                                    strokeDasharray={`${productivityAnalysis.completionRate * 2.51} 251.2`}
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="40"
                                    cx="50"
                                    cy="50"
                                  />
                                </svg>
                                <div className="absolute text-2xl font-bold">
                                  {productivityAnalysis.completionRate}%
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">أوقات الإنتاجية</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div>
                                <div className="flex justify-between mb-1">
                                  <span className="text-sm">اليوم الأكثر إنتاجية</span>
                                  <span className="text-sm font-medium">{productivityAnalysis.mostProductiveDay}</span>
                                </div>
                                <Progress value={100} className="h-2" />
                              </div>
                              <div>
                                <div className="flex justify-between mb-1">
                                  <span className="text-sm">الوقت الأكثر إنتاجية</span>
                                  <span className="text-sm font-medium">{productivityAnalysis.mostProductiveTime}</span>
                                </div>
                                <Progress value={100} className="h-2" />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">اقتراحات لتحسين الإنتاجية</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {productivityAnalysis.suggestedImprovements.map((suggestion, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                                  <span className="text-xs text-primary">{index + 1}</span>
                                </div>
                                <span>{suggestion}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center">
                      <p className="text-muted-foreground">لا توجد بيانات متاحة</p>
                      <Button
                        variant="outline"
                        className="mt-2"
                        onClick={handleGetProductivityAnalysis}
                      >
                        تحليل الإنتاجية
                      </Button>
                    </div>
                  )}
                </ScrollArea>
              </TabsContent>
              
              {/* تبويب المزاج */}
              <TabsContent value="mood" className="flex-1 p-0 m-0">
                <ScrollArea className="h-full p-4">
                  {isAnalyzing ? (
                    <div className="h-full flex flex-col items-center justify-center">
                      <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent mb-4" />
                      <p className="text-muted-foreground">جاري تحليل بيانات المزاج...</p>
                    </div>
                  ) : moodAnalysis ? (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">متوسط المزاج</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-col items-center">
                              <div className="relative h-32 w-32 flex items-center justify-center">
                                <svg className="h-full w-full" viewBox="0 0 100 100">
                                  <circle
                                    className="text-muted-foreground/20"
                                    strokeWidth="8"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="40"
                                    cx="50"
                                    cy="50"
                                  />
                                  <circle
                                    className="text-primary"
                                    strokeWidth="8"
                                    strokeDasharray={`${moodAnalysis.averageMood * 25.12} 251.2`}
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="40"
                                    cx="50"
                                    cy="50"
                                  />
                                </svg>
                                <div className="absolute text-2xl font-bold">
                                  {moodAnalysis.averageMood}/10
                                </div>
                              </div>
                              <Badge
                                className={`mt-2 ${moodAnalysis.moodTrend === 'improving' ? 'bg-green-500' : moodAnalysis.moodTrend === 'declining' ? 'bg-red-500' : 'bg-yellow-500'}`}
                              >
                                {moodAnalysis.moodTrend === 'improving' ? 'تحسن' : moodAnalysis.moodTrend === 'declining' ? 'تراجع' : 'مستقر'}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">العلاقات</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div>
                                <div className="flex justify-between mb-1">
                                  <span className="text-sm">الإنتاجية</span>
                                  <span className="text-sm font-medium">{moodAnalysis.correlations.productivity * 100}%</span>
                                </div>
                                <Progress value={moodAnalysis.correlations.productivity * 100} className="h-2" />
                              </div>
                              <div>
                                <div className="flex justify-between mb-1">
                                  <span className="text-sm">النوم</span>
                                  <span className="text-sm font-medium">{moodAnalysis.correlations.sleep * 100}%</span>
                                </div>
                                <Progress value={moodAnalysis.correlations.sleep * 100} className="h-2" />
                              </div>
                              <div>
                                <div className="flex justify-between mb-1">
                                  <span className="text-sm">التمارين</span>
                                  <span className="text-sm font-medium">{moodAnalysis.correlations.exercise * 100}%</span>
                                </div>
                                <Progress value={moodAnalysis.correlations.exercise * 100} className="h-2" />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">اقتراحات لتحسين المزاج</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {moodAnalysis.suggestions.map((suggestion, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                                  <span className="text-xs text-primary">{index + 1}</span>
                                </div>
                                <span>{suggestion}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center">
                      <p className="text-muted-foreground">لا توجد بيانات متاحة</p>
                      <Button
                        variant="outline"
                        className="mt-2"
                        onClick={handleGetMoodAnalysis}
                      >
                        تحليل المزاج
                      </Button>
                    </div>
                  )}
                </ScrollArea>
              </TabsContent>
              
              {/* تبويب الأهداف */}
              <TabsContent value="goals" className="flex-1 p-0 m-0">
                <ScrollArea className="h-full p-4">
                  {goalBreakdowns.length > 0 ? (
                    <div className="space-y-6">
                      {goalBreakdowns.map((breakdown) => (
                        <Card key={breakdown.goalId}>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">{breakdown.goalTitle}</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <h4 className="text-sm font-medium">المهام المقترحة:</h4>
                              <ul className="space-y-3">
                                {breakdown.suggestedTasks.map((task, index) => (
                                  <li key={index} className="border rounded-md p-3">
                                    <div className="flex justify-between items-start">
                                      <div className="flex items-start gap-2">
                                        <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                                          <span className="text-xs text-primary">{index + 1}</span>
                                        </div>
                                        <div>
                                          <h5 className="font-medium">{task.title}</h5>
                                          <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-1">
                                              <Clock className="h-3.5 w-3.5" />
                                              <span>{task.estimatedDuration} دقيقة</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                              <Calendar className="h-3.5 w-3.5" />
                                              <span>{task.suggestedTime}</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <Badge
                                        className={`${task.priority === 'high' ? 'bg-red-500' : task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`}
                                      >
                                        {task.priority === 'high' ? 'عالية' : task.priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                                      </Badge>
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center">
                      <p className="text-muted-foreground">لم يتم تحليل أي أهداف بعد</p>
                      <p className="text-sm text-muted-foreground mt-1 mb-2">قم بتحليل هدف من صفحة الأهداف</p>
                    </div>
                  )}
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      )}
    </>
  );
};

export default AIAssistant;