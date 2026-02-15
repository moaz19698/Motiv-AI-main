import { useState, useEffect } from "react";
import { User, Palette, Calendar, Shield, HelpCircle, Moon, Sun, Globe, Smartphone, Save, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/auth-context";
import authService from "@/services/authService";
import { useLanguage, Language, LANGUAGES } from "@/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Settings = () => {
  const { toast } = useToast();
  const { user, updateUser, isAuthenticated } = useAuth();
  const { t, dir, isRTL, language: currentLanguage, setLanguage: setAppLanguage } = useLanguage();
  
  const [theme, setTheme] = useState("dark");
  const [isSaving, setIsSaving] = useState(false);

  // Profile form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");

  // Load user data
  useEffect(() => {
    if (user) {
      const nameParts = (user.name || "").split(" ");
      setFirstName(nameParts[0] || "");
      setLastName(nameParts.slice(1).join(" ") || "");
      setEmail(user.email || "");
      setPhone((user as any).phone || "");
      setBio((user as any).bio || "");
    }
  }, [user]);

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const handleSaveProfile = async () => {
    if (!isAuthenticated) {
      toast({
        title: t('settings.notLoggedIn'),
        description: t('settings.pleaseLogin'),
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);
    try {
      const fullName = `${firstName} ${lastName}`.trim();
      const updatedData = {
        name: fullName,
        email,
      };

      await authService.updateProfile(updatedData);
      
      // Update local state
      updateUser({
        name: fullName,
        email,
      });

      // Save additional data to localStorage
      const additionalData = { phone, bio };
      localStorage.setItem("motivai_profile_extra", JSON.stringify(additionalData));

      toast({
        title: t('settings.profileSaved') + " ✅",
        description: t('settings.personalInfo'),
      });
    } catch (error: any) {
      toast({
        title: t('common.error'),
        description: error.message || t('settings.profileSaveError'),
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Load additional profile data from localStorage
  useEffect(() => {
    try {
      const extra = localStorage.getItem("motivai_profile_extra");
      if (extra) {
        const parsed = JSON.parse(extra);
        if (parsed.phone) setPhone(parsed.phone);
        if (parsed.bio) setBio(parsed.bio);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }

    toast({
      title: t('settings.themeChanged'),
      description: newTheme === "dark" ? t('settings.darkModeEnabled') : t('settings.lightModeEnabled'),
    });
  };

  const integrations = [
    {
      name: "Google Calendar",
      icon: "📅",
      connected: true,
      description: "مزامنة المهام والأحداث مع Google Calendar",
      status: "متصل",
      lastSync: "منذ 5 دقائق"
    },
    {
      name: "Microsoft Outlook",
      icon: "📧",
      connected: false,
      description: "ربط البريد الإلكتروني والتقويم",
      status: "غير متصل",
      lastSync: "لم يتم"
    },
    {
      name: "Notion",
      icon: "📝",
      connected: false,
      description: "مزامنة الملاحظات والمشاريع",
      status: "غير متصل",
      lastSync: "لم يتم"
    },
    {
      name: "Slack",
      icon: "💬",
      connected: false,
      description: "مشاركة المهام في قنوات Slack",
      status: "غير متصل",
      lastSync: "لم يتم"
    }
  ];

  return (
    <div className={`min-h-screen bg-background p-3 sm:p-6 ${isRTL ? 'rtl' : 'ltr'}`} dir={dir}>
      <div className="max-w-4xl mx-auto space-y-3 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-ai bg-clip-text text-transparent">
              {t('settings.title')}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">{t('settings.subtitle')}</p>
          </div>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-2 gap-1 sm:gap-2">
            <TabsTrigger value="profile" className="w-full text-xs sm:text-sm py-1 sm:py-2">{t('settings.profile')}</TabsTrigger>
            <TabsTrigger value="appearance" className="w-full text-xs sm:text-sm py-1 sm:py-2">{t('settings.appearance')}</TabsTrigger>
          </TabsList>

          {/* Profile Settings */}
          <TabsContent value="profile" className="space-y-4 sm:space-y-6">
            <Card>
              <CardHeader className="px-3 py-2 sm:px-6 sm:py-4">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <User className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t('settings.personalInfo')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-6 px-3 sm:px-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">{t('settings.firstName')}</Label>
                    <Input 
                      id="firstName" 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder={t('settings.firstNamePlaceholder')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">الاسم الأخير</Label>
                    <Input 
                      id="lastName" 
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="أدخل الاسم الأخير"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">البريد الإلكتروني</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@email.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">رقم الهاتف</Label>
                    <Input 
                      id="phone" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966501234567"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">نبذة شخصية</Label>
                  <Textarea 
                    id="bio" 
                    placeholder="اكتب نبذة عن نفسك..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>

                <Button 
                  className="bg-gradient-ai hover:opacity-90"
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                      جاري الحفظ...
                    </>
                  ) : (
                    <>
                      <Save className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {t('settings.saveChanges')}
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

          </TabsContent>

          {/* Appearance */}
          <TabsContent value="appearance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  {t('settings.appearance')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <h4 className="font-medium mb-3">{t('settings.theme')}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div 
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          theme === 'dark' ? 'border-primary bg-primary/10' : 'border-border'
                        }`}
                        onClick={() => handleThemeChange('dark')}
                      >
                        <div className="flex items-center gap-3">
                          <Moon className="w-5 h-5" />
                          <div>
                            <h5 className="font-medium">{t('settings.darkMode')}</h5>
                          </div>
                        </div>
                      </div>
                      <div 
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          theme === 'light' ? 'border-primary bg-primary/10' : 'border-border'
                        }`}
                        onClick={() => handleThemeChange('light')}
                      >
                        <div className="flex items-center gap-3">
                          <Sun className="w-5 h-5" />
                          <div>
                            <h5 className="font-medium">{t('settings.lightMode')}</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">{t('settings.language')}</h4>
                    <LanguageSwitcher variant="full" />
                  </div>

                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Settings;
