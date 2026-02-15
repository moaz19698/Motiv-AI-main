import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, XCircle, AlertCircle, Database, MousePointer, Brain } from 'lucide-react';
import { runAllTests, testApiConnection, testButtonFunctionality, testDatabaseOperations } from '@/utils/testUtils';
import { useToast } from '@/components/ui/use-toast';
import { useAIAssistantStore } from '@/services/aiAssistantService';

const TestPage = () => {
  const { toast } = useToast();
  const [testResults, setTestResults] = useState<{ success: boolean; results: Record<string, boolean> } | null>(null);
  const [apiConnectionStatus, setApiConnectionStatus] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { messages, productivityAnalysis, moodAnalysis, goalBreakdowns } = useAIAssistantStore();

  const handleRunTests = () => {
    setIsLoading(true);
    try {
      const results = runAllTests();
      setTestResults(results);
      
      toast({
        title: results.success ? 'نجاح الاختبارات' : 'فشل بعض الاختبارات',
        description: results.success 
          ? 'تم اجتياز جميع الاختبارات بنجاح!' 
          : 'فشلت بعض الاختبارات. يرجى مراجعة النتائج.',
        variant: results.success ? 'default' : 'destructive',
      });
    } catch (error) {
      console.error('خطأ أثناء تشغيل الاختبارات:', error);
      toast({
        title: 'خطأ',
        description: 'حدث خطأ أثناء تشغيل الاختبارات.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestApiConnection = async () => {
    setIsLoading(true);
    try {
      const isConnected = await testApiConnection();
      setApiConnectionStatus(isConnected);
      
      toast({
        title: isConnected ? 'نجاح الاتصال' : 'فشل الاتصال',
        description: isConnected 
          ? 'تم الاتصال بخادم API بنجاح!' 
          : 'فشل الاتصال بخادم API. يرجى التحقق من إعدادات الاتصال.',
        variant: isConnected ? 'default' : 'destructive',
      });
    } catch (error) {
      console.error('خطأ أثناء اختبار اتصال API:', error);
      toast({
        title: 'خطأ',
        description: 'حدث خطأ أثناء اختبار اتصال API.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestAIAssistant = () => {
    toast({
      title: 'تم تفعيل المساعد الذكي',
      description: 'يمكنك الآن استخدام المساعد الذكي من خلال الزر الموجود في أسفل الشاشة',
    });
  };

  return (
    <div className="container mx-auto py-8 rtl">
      <h1 className="text-3xl font-bold mb-6">صفحة اختبار التطبيق</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>اختبارات الوظائف الأساسية</CardTitle>
            <CardDescription>اختبار وظائف المصادقة والوظائف الأساسية</CardDescription>
          </CardHeader>
          <CardContent>
            {testResults && (
              <div className="space-y-4">
                {Object.entries(testResults.results).map(([testName, result]) => (
                  <div key={testName} className="flex items-center justify-between p-3 border rounded-md">
                    <div className="flex items-center gap-2">
                      {result ? (
                        <CheckCircle className="h-5 w-5 text-success" />
                      ) : (
                        <XCircle className="h-5 w-5 text-destructive" />
                      )}
                      <span className="font-medium">
                        {testName === 'login' && 'اختبار تسجيل الدخول'}
                        {testName === 'logout' && 'اختبار تسجيل الخروج'}
                        {/* تم إزالة اختبار الإشعارات */}
                        {testName === 'buttons' && 'اختبار وظائف الأزرار'}
                        {testName === 'database' && 'اختبار قاعدة البيانات'}
                      </span>
                    </div>
                    <span className={result ? 'text-success' : 'text-destructive'}>
                      {result ? 'نجاح' : 'فشل'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleRunTests} disabled={isLoading} className="w-full">
              {isLoading ? 'جاري التشغيل...' : 'تشغيل الاختبارات'}
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>اختبار اتصال API</CardTitle>
            <CardDescription>التحقق من الاتصال بخادم API</CardDescription>
          </CardHeader>
          <CardContent>
            {apiConnectionStatus !== null && (
              <Alert variant={apiConnectionStatus ? 'default' : 'destructive'} className="mb-4">
                <div className="flex items-center gap-2">
                  {apiConnectionStatus ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <AlertCircle className="h-5 w-5" />
                  )}
                  <AlertTitle>
                    {apiConnectionStatus ? 'تم الاتصال بنجاح' : 'فشل الاتصال'}
                  </AlertTitle>
                </div>
                <AlertDescription>
                  {apiConnectionStatus
                    ? 'تم الاتصال بخادم API بنجاح. يمكنك الآن استخدام وظائف التطبيق.'
                    : 'فشل الاتصال بخادم API. يرجى التحقق من إعدادات الاتصال أو المحاولة مرة أخرى لاحقًا.'}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleTestApiConnection} disabled={isLoading} className="w-full">
              {isLoading ? 'جاري الاختبار...' : 'اختبار الاتصال'}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>اختبار المساعد الذكي</CardTitle>
            <CardDescription>اختبار وظائف المساعد الذكي</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-6">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <Brain className="h-12 w-12 text-primary" />
              </div>
              <div className="space-y-2 mb-4">
                <p><strong>عدد الرسائل:</strong> {messages.length}</p>
                <p><strong>تحليل الإنتاجية:</strong> {productivityAnalysis ? 'متاح' : 'غير متاح'}</p>
                <p><strong>تحليل المزاج:</strong> {moodAnalysis ? 'متاح' : 'غير متاح'}</p>
                <p><strong>تحليل الأهداف:</strong> {goalBreakdowns.length} هدف</p>
              </div>
              <Button 
                onClick={handleTestAIAssistant}
                className="w-full">
                تفعيل المساعد الذكي
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>اختبار وظائف الأزرار</CardTitle>
            <CardDescription>اختبار تفاعل الأزرار في التطبيق</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-6">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <MousePointer className="h-12 w-12 text-primary" />
              </div>
              <Button 
                onClick={() => {
                  const result = testButtonFunctionality();
                  toast({
                    title: result ? 'نجاح الاختبار' : 'فشل الاختبار',
                    description: result 
                      ? 'تم اختبار وظائف الأزرار بنجاح!' 
                      : 'فشل اختبار وظائف الأزرار.',
                    variant: result ? 'default' : 'destructive',
                  });
                }}
                className="w-full"
              >
                اختبار وظائف الأزرار
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>اختبار قاعدة البيانات</CardTitle>
            <CardDescription>اختبار عمليات قاعدة البيانات</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-6">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <Database className="h-12 w-12 text-primary" />
              </div>
              <Button 
                onClick={() => {
                  const result = testDatabaseOperations();
                  toast({
                    title: result ? 'نجاح الاختبار' : 'فشل الاختبار',
                    description: result 
                      ? 'تم اختبار عمليات قاعدة البيانات بنجاح!' 
                      : 'فشل اختبار عمليات قاعدة البيانات.',
                    variant: result ? 'default' : 'destructive',
                  });
                }}
                className="w-full"
              >
                اختبار قاعدة البيانات
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>حالة التطبيق</CardTitle>
          <CardDescription>ملخص حالة التطبيق والاختبارات</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 border rounded-md">
              <h3 className="text-lg font-medium mb-2">المصادقة</h3>
              <p className="text-muted-foreground">
                تم ربط صفحات تسجيل الدخول والتسجيل بخدمات المصادقة. يمكن للمستخدمين إنشاء حسابات جديدة وتسجيل الدخول.
              </p>
            </div>
            
            {/* تم إزالة قسم الإشعارات */}
            
            <div className="p-4 border rounded-md">
              <h3 className="text-lg font-medium mb-2">التوافق مع الأجهزة المحمولة</h3>
              <p className="text-muted-foreground">
                تم تحسين واجهة المستخدم لتكون متوافقة مع الأجهزة المحمولة. يمكن للمستخدمين الوصول إلى التطبيق من أي جهاز.
              </p>
            </div>

            <div className="p-4 border rounded-md">
              <h3 className="text-lg font-medium mb-2">وظائف الأزرار وقاعدة البيانات</h3>
              <p className="text-muted-foreground">
                تم اختبار وظائف الأزرار وعمليات قاعدة البيانات للتأكد من عملها بشكل صحيح. يمكن للمستخدمين التفاعل مع التطبيق بسلاسة.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TestPage;