import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, XCircle, AlertCircle, Database, MousePointer, Brain } from 'lucide-react';
import { runAllTests, testApiConnection, testButtonFunctionality, testDatabaseOperations } from '@/utils/testUtils';
import { useToast } from '@/components/ui/use-toast';
import { useAIAssistantStore } from '@/services/aiAssistantService';
import { useLanguage } from '@/i18n';

const TestPage = () => {
  const { toast } = useToast();
  const { t, dir, isRTL } = useLanguage();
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
        title: results.success ? t('test.toasts.testsSuccessTitle') : t('test.toasts.testsFailureTitle'),
        description: results.success 
          ? t('test.toasts.testsSuccessDesc')
          : t('test.toasts.testsFailureDesc'),
        variant: results.success ? 'default' : 'destructive',
      });
    } catch (error) {
      console.error(t('test.errors.runTests'), error);
      toast({
        title: t('test.toasts.errorTitle'),
        description: t('test.toasts.errorRunningTestsDesc'),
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
        title: isConnected ? t('test.toasts.apiSuccessTitle') : t('test.toasts.apiFailureTitle'),
        description: isConnected 
          ? t('test.toasts.apiSuccessDesc')
          : t('test.toasts.apiFailureDesc'),
        variant: isConnected ? 'default' : 'destructive',
      });
    } catch (error) {
      console.error(t('test.errors.testApi'), error);
      toast({
        title: t('test.toasts.errorTitle'),
        description: t('test.toasts.errorTestingApiDesc'),
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestAIAssistant = () => {
    toast({
      title: t('test.toasts.aiActivatedTitle'),
      description: t('test.toasts.aiActivatedDesc'),
    });
  };

  return (
    <div className={`container mx-auto py-8 ${isRTL ? 'rtl' : 'ltr'}`} dir={dir}>
      <h1 className="text-3xl font-bold mb-6">{t('test.pageTitle')}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>{t('test.cards.basicTests.title')}</CardTitle>
            <CardDescription>{t('test.cards.basicTests.description')}</CardDescription>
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
                        {testName === 'login' && t('test.tests.login')}
                        {testName === 'logout' && t('test.tests.logout')}
                        {testName === 'buttons' && t('test.tests.buttons')}
                        {testName === 'database' && t('test.tests.database')}
                      </span>
                    </div>
                    <span className={result ? 'text-success' : 'text-destructive'}>
                      {result ? t('test.status.success') : t('test.status.failure')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleRunTests} disabled={isLoading} className="w-full">
              {isLoading ? t('test.actions.running') : t('test.actions.runTests')}
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('test.cards.api.title')}</CardTitle>
            <CardDescription>{t('test.cards.api.description')}</CardDescription>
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
                    {apiConnectionStatus ? t('test.apiStatus.connectedTitle') : t('test.apiStatus.failedTitle')}
                  </AlertTitle>
                </div>
                <AlertDescription>
                  {apiConnectionStatus
                    ? t('test.apiStatus.connectedDesc')
                    : t('test.apiStatus.failedDesc')}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleTestApiConnection} disabled={isLoading} className="w-full">
              {isLoading ? t('test.actions.testing') : t('test.actions.testConnection')}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>{t('test.cards.ai.title')}</CardTitle>
            <CardDescription>{t('test.cards.ai.description')}</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-6">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <Brain className="h-12 w-12 text-primary" />
              </div>
              <div className="space-y-2 mb-4">
                <p><strong>{t('test.aiStats.messages')}:</strong> {messages.length}</p>
                <p><strong>{t('test.aiStats.productivity')}:</strong> {productivityAnalysis ? t('test.aiStats.available') : t('test.aiStats.notAvailable')}</p>
                <p><strong>{t('test.aiStats.mood')}:</strong> {moodAnalysis ? t('test.aiStats.available') : t('test.aiStats.notAvailable')}</p>
                <p><strong>{t('test.aiStats.goals')}:</strong> {t('test.aiStats.goalsCount', { count: goalBreakdowns.length })}</p>
              </div>
              <Button 
                onClick={handleTestAIAssistant}
                className="w-full">
                {t('test.actions.activateAi')}
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>{t('test.cards.buttons.title')}</CardTitle>
            <CardDescription>{t('test.cards.buttons.description')}</CardDescription>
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
                    title: result ? t('test.toasts.testSuccessTitle') : t('test.toasts.testFailureTitle'),
                    description: result 
                      ? t('test.toasts.buttonsSuccessDesc')
                      : t('test.toasts.buttonsFailureDesc'),
                    variant: result ? 'default' : 'destructive',
                  });
                }}
                className="w-full"
              >
                {t('test.actions.testButtons')}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('test.cards.database.title')}</CardTitle>
            <CardDescription>{t('test.cards.database.description')}</CardDescription>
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
                    title: result ? t('test.toasts.testSuccessTitle') : t('test.toasts.testFailureTitle'),
                    description: result 
                      ? t('test.toasts.databaseSuccessDesc')
                      : t('test.toasts.databaseFailureDesc'),
                    variant: result ? 'default' : 'destructive',
                  });
                }}
                className="w-full"
              >
                {t('test.actions.testDatabase')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('test.cards.appStatus.title')}</CardTitle>
          <CardDescription>{t('test.cards.appStatus.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 border rounded-md">
              <h3 className="text-lg font-medium mb-2">{t('test.appStatus.auth.title')}</h3>
              <p className="text-muted-foreground">
                {t('test.appStatus.auth.description')}
              </p>
            </div>
            
            <div className="p-4 border rounded-md">
              <h3 className="text-lg font-medium mb-2">{t('test.appStatus.mobile.title')}</h3>
              <p className="text-muted-foreground">
                {t('test.appStatus.mobile.description')}
              </p>
            </div>

            <div className="p-4 border rounded-md">
              <h3 className="text-lg font-medium mb-2">{t('test.appStatus.buttonsDb.title')}</h3>
              <p className="text-muted-foreground">
                {t('test.appStatus.buttonsDb.description')}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TestPage;