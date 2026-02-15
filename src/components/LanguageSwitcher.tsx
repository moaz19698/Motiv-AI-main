import React from 'react';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage, Language, LANGUAGES } from '@/i18n';

interface LanguageSwitcherProps {
  variant?: 'default' | 'compact' | 'full';
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'default',
  className = '',
}) => {
  const { language, setLanguage, t } = useLanguage();
  const currentLang = LANGUAGES[language];

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  if (variant === 'compact') {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={`h-9 w-9 ${className}`}
            title={t('settings.selectLanguage')}
          >
            <Globe className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[140px]">
          {(Object.keys(LANGUAGES) as Language[]).map((lang) => (
            <DropdownMenuItem
              key={lang}
              onClick={() => handleLanguageChange(lang)}
              className={`flex items-center gap-2 cursor-pointer ${
                language === lang ? 'bg-primary/10 text-primary' : ''
              }`}
            >
              <span className="text-base">{LANGUAGES[lang].flag}</span>
              <span className="font-medium">{LANGUAGES[lang].nativeName}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        <label className="text-sm font-medium text-muted-foreground">
          {t('settings.language')}
        </label>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(LANGUAGES) as Language[]).map((lang) => (
            <Button
              key={lang}
              variant={language === lang ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleLanguageChange(lang)}
              className={`flex items-center gap-2 ${
                language === lang ? 'bg-primary text-primary-foreground' : ''
              }`}
            >
              <span>{LANGUAGES[lang].flag}</span>
              <span>{LANGUAGES[lang].nativeName}</span>
            </Button>
          ))}
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={`flex items-center gap-2 ${className}`}
        >
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline">{currentLang.flag}</span>
          <span className="hidden md:inline">{currentLang.nativeName}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[160px]">
        {(Object.keys(LANGUAGES) as Language[]).map((lang) => (
          <DropdownMenuItem
            key={lang}
            onClick={() => handleLanguageChange(lang)}
            className={`flex items-center gap-3 cursor-pointer ${
              language === lang ? 'bg-primary/10 text-primary' : ''
            }`}
          >
            <span className="text-lg">{LANGUAGES[lang].flag}</span>
            <div className="flex flex-col">
              <span className="font-medium">{LANGUAGES[lang].nativeName}</span>
              <span className="text-xs text-muted-foreground">
                {LANGUAGES[lang].name}
              </span>
            </div>
            {language === lang && (
              <span className="ms-auto text-primary">✓</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
