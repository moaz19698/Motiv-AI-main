import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, User, ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/components/ui/use-toast";
import authService from "@/services/authService";
import { useAuth } from "@/context/auth-context";
import BrandLogo from "@/components/BrandLogo";
import { useLanguage } from "@/i18n";

const Register = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login } = useAuth();
  const { t, dir, isRTL } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate password confirmation
    if (password !== confirmPassword) {
      setError(t('auth.passwordMismatch'));
      return;
    }

    // Validate acceptance of terms
    if (!agreeTerms) {
      setError(t('auth.mustAgreeTerms'));
      return;
    }

    setIsLoading(true);
    
    try {
      // Call register service
      const userData = await authService.register({ name, email, password });
      
      // Update auth state
      login(userData, userData.token);
      
      // Show success toast
      toast({
        title: t('auth.registerSuccess'),
        description: t('auth.registerWelcome'),
        variant: "success",
      });
      
      // Navigate to dashboard
      navigate("/dashboard");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(t('auth.registerError'));
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    if (!password) return { strength: 0, text: "" };
    
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    
    let text = "";
    let color = "";
    
    switch (strength) {
      case 0:
      case 1:
        text = t('auth.passwordStrength.veryWeak');
        color = "bg-destructive";
        break;
      case 2:
        text = t('auth.passwordStrength.weak');
        color = "bg-destructive/70";
        break;
      case 3:
        text = t('auth.passwordStrength.medium');
        color = "bg-amber-500";
        break;
      case 4:
        text = t('auth.passwordStrength.strong');
        color = "bg-lime-500";
        break;
      case 5:
        text = t('auth.passwordStrength.veryStrong');
        color = "bg-success";
        break;
    }
    
    return { strength: (strength / 5) * 100, text, color };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className={`min-h-screen bg-gradient-soft flex flex-col items-center justify-center p-4 ${isRTL ? 'rtl' : 'ltr'}`} dir={dir}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <BrandLogo className="mb-8 w-fit mx-auto" size="lg" />

        <Card className="border-border shadow-medium">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">{t('auth.registerTitle')}</CardTitle>
            <CardDescription className="text-center text-muted-foreground">
              {t('auth.registerSubtitle')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md mb-4">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t('auth.fullName')}</Label>
                <div className="relative">
                  <User className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-2.5 h-5 w-5 text-muted-foreground`} />
                  <Input
                    id="name"
                    type="text"
                    placeholder={t('auth.fullNamePlaceholder')}
                    className={isRTL ? 'pr-10' : 'pl-10'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t('auth.email')}</Label>
                <div className="relative">
                  <Mail className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-2.5 h-5 w-5 text-muted-foreground`} />
                  <Input
                    id="email"
                    type="email"
                    placeholder={t('auth.emailPlaceholder')}
                    className={isRTL ? 'pr-10' : 'pl-10'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">{t('auth.password')}</Label>
                <div className="relative">
                  <Lock className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-2.5 h-5 w-5 text-muted-foreground`} />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className={isRTL ? 'pr-10' : 'pl-10'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute ${isRTL ? 'left-3' : 'right-3'} top-2.5 text-muted-foreground hover:text-foreground`}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {password && (
                  <div className="mt-2 space-y-1">
                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${passwordStrength.color} register-background`} 
                        style={{ '--register-bg-image': `linear-gradient(to right, currentColor ${passwordStrength.strength}%, transparent 0%)` } as React.CSSProperties}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {t('auth.passwordStrength.label')}: {passwordStrength.text}
                    </p>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">{t('auth.confirmPassword')}</Label>
                <div className="relative">
                  <Lock className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-2.5 h-5 w-5 text-muted-foreground`} />
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    className={isRTL ? 'pr-10' : 'pl-10'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="flex items-start space-x-2 space-x-reverse">
                <Checkbox
                  id="terms"
                  checked={agreeTerms}
                  onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                  className="mt-1"
                />
                <Label
                  htmlFor="terms"
                  className="text-sm font-normal cursor-pointer"
                >
                  {t('auth.agreeTo')}{" "}
                  <Link to="/terms" className="text-primary hover:underline">
                    {t('auth.termsAndConditions')}
                  </Link>{" "}
                  {t('common.and')}{" "}
                  <Link to="/privacy" className="text-primary hover:underline">
                    {t('auth.privacyPolicy')}
                  </Link>
                </Label>
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-ai hover:opacity-90"
                disabled={isLoading}
              >
                {isLoading ? t('auth.registering') : t('auth.register')}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="text-center text-sm text-muted-foreground">
              {t('auth.hasAccount')}{" "}
              <Link to="/login" className="text-primary hover:underline">
                {t('auth.login')}
              </Link>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate("/")}
            >
              <ArrowLeft className={`${isRTL ? 'ml-2' : 'mr-2'} h-4 w-4`} />
              {t('auth.backToHome')}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Register;
