import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { STORAGE_KEYS } from "@/config";
import {
  Activity,
  Calendar,
  CheckSquare,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  Moon,
  Settings,
  Smile,
  Sun,
  Target,
  UserPlus,
  Globe,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";
import authService from "@/services/authService";
import { useLanguage, Language, LANGUAGES } from "@/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import NotificationsPopover from "@/components/NotificationsPopover";

const STORAGE_KEY_SIDEBAR = "motivai_sidebar_expanded";

type NavItem = {
  icon: LucideIcon;
  label: string;
  href: string;
  tooltip: string;
  hide?: boolean;
};

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t, dir, isRTL, language, setLanguage } = useLanguage();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // expanded from localStorage + hover expand
  const [pinnedExpanded, setPinnedExpanded] = useState(false);
  const [hoverExpanded, setHoverExpanded] = useState(false);

  const expanded = pinnedExpanded || hoverExpanded;

  const readToken = () => localStorage.getItem(STORAGE_KEYS.TOKEN);

  // init (login + theme + sidebar pinned)
  useEffect(() => {
    setIsLoggedIn(!!readToken());

    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    setIsDarkMode(shouldUseDark);
    if (shouldUseDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }

    const readPinned = () => localStorage.getItem(STORAGE_KEY_SIDEBAR) === "1";
    setPinnedExpanded(readPinned());

    const onStorage = () => {
      setIsLoggedIn(!!readToken());
      setPinnedExpanded(readPinned());
    };
    window.addEventListener("storage", onStorage);

    const onFocus = () => {
      setIsLoggedIn(!!readToken());
      setPinnedExpanded(readPinned());
    };
    window.addEventListener("focus", onFocus);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  // theme toggle
  const toggleTheme = () => {
    const newDark = !isDarkMode;
    setIsDarkMode(newDark);

    if (newDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // logout
  const handleLogout = () => {
    authService.logout();
    setIsLoggedIn(false);
    navigate("/");
  };

  // optional: pin/unpin expand (if you want to use it later)
  const setPinned = (v: boolean) => {
    setPinnedExpanded(v);
    localStorage.setItem(STORAGE_KEY_SIDEBAR, v ? "1" : "0");
  };

  const navItems: NavItem[] = useMemo(
    () => [
      { icon: Home, label: t('nav.home'), href: "/", tooltip: t('nav.tooltips.home') },
      {
        icon: LayoutDashboard,
        label: t('nav.dashboard'),
        href: "/dashboard",
        tooltip: t('nav.tooltips.dashboard'),
      },
      {
        icon: CheckSquare,
        label: t('nav.tasks'),
        href: "/tasks",
        tooltip: t('nav.tooltips.tasks'),
      },
      {
        icon: Target,
        label: t('nav.goals'),
        href: "/goals",
        tooltip: t('nav.tooltips.goals'),
      },
      {
        icon: Calendar,
        label: t('nav.calendar'),
        href: "/calendar",
        tooltip: t('nav.tooltips.calendar'),
      },
      {
        icon: Settings,
        label: t('nav.settings'),
        href: "/settings",
        tooltip: t('nav.tooltips.settings'),
      },

      // Hidden pages in sidebar
      { icon: Activity, label: t('nav.habits'), href: "/habits", tooltip: t('nav.tooltips.habits'), hide: true },
      { icon: Smile, label: t('nav.mood'), href: "/mood", tooltip: t('nav.tooltips.mood'), hide: true },
    ],
    [t]
  );

  const filteredNavItems = navItems.filter((i) => !i.hide);

  const SidebarLink = ({ item }: { item: NavItem }) => {
    const isActive = location.pathname === item.href;
    const Icon = item.icon;

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              to={item.href}
              className={`flex items-center gap-3 h-11 rounded-full px-3 transition-all duration-200 ${
                isActive
                  ? "bg-primary/15 ring-1 ring-primary/20 text-primary"
                  : "text-foreground/80 hover:text-primary hover:bg-primary/10"
              }`}
              title={item.tooltip}
            >
              <span
                className={`flex items-center justify-center w-9 h-9 rounded-full border border-border/40 bg-background/70 shadow-sm ${
                  isActive ? "border-primary/30 bg-primary/10" : ""
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-primary" : "text-foreground/70"}`} />
              </span>

              {/* Label shows only on expand/hover */}
              <span
                className={`whitespace-nowrap text-sm font-medium transition-all duration-200 ${
                  expanded ? "opacity-100" : "opacity-0 w-0 overflow-hidden"
                }`}
              >
                {item.label}
              </span>
            </Link>
          </TooltipTrigger>

          {/* Tooltip shows when the sidebar is collapsed */}
          {!expanded && (
            <TooltipContent side="left">
              <p>{item.label}</p>
            </TooltipContent>
          )}
        </Tooltip>
      </TooltipProvider>
    );
  };

  return (
    // ✅ Sidebar positioned based on language direction
    <aside
      dir={dir}
      onMouseEnter={() => setHoverExpanded(true)}
      onMouseLeave={() => setHoverExpanded(false)}
      className={`
        fixed top-0 ${isRTL ? 'right-0' : 'left-0'} z-50 h-screen
        ${expanded ? "w-[300px]" : "w-[92px]"}
        transition-all duration-300
        ${isRTL ? 'border-l' : 'border-r'} border-border/60
        bg-background/95 dark:bg-background/90
        backdrop-blur-xl
        shadow-[0_25px_80px_-30px_rgba(0,0,0,0.35)]
        flex flex-col
      `}
    >
      {/* Top: Logo Icon ONLY */}
      <div className="p-4">
        <BrandLogo
          size="lg"
          showText={expanded}
          className={`mx-auto ${expanded ? "justify-center w-full" : ""}`}
        />

        {/* Divider */}
        <div className="mt-4 h-px bg-border/60" />
      </div>

      {/* Middle: Links */}
      <div className="px-3 flex-1 min-h-0 overflow-y-auto space-y-1">
        {filteredNavItems.map((item) => (
          <SidebarLink key={item.href} item={item} />
        ))}
      </div>

      {/* Bottom controls */}
      <div className="p-3 space-y-2 border-t border-border/60">
        {/* ✅ Language + Notifications */}
        <div className="flex items-center justify-center gap-2">
          <LanguageSwitcher variant="compact" className="" />
          <NotificationsPopover />
        </div>

        {/* ✅ Logout above dark mode */}
        {isLoggedIn ? (
          <Button
            type="button"
            variant="outline"
            onClick={handleLogout}
            className="w-full justify-center gap-2 rounded-full remember:rounded-full h-11 border-primary/30 bg-background/70 hover:bg-primary/10 hover:text-primary"
          >
            <LogOut className="h-4 w-4" />
            <span
              className={`transition-all duration-200 ${
                expanded ? "opacity-100" : "opacity-0 w-0 overflow-hidden"
              }`}
            >
              {t('nav.logout')}
            </span>
          </Button>
        ) : (
          <div className="grid grid-cols-1 gap-2">
            <Link to="/login" className="block">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-center h-11 rounded-full font-medium border-primary/30 bg-background/70 hover:bg-primary/10 hover:text-primary shadow-sm"
              >
                <LogIn className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                <span
                  className={`transition-all duration-200 ${
                    expanded ? "opacity-100" : "opacity-0 w-0 overflow-hidden"
                  }`}
                >
                  {t('nav.login')}
                </span>
              </Button>
            </Link>

            <Link to="/register" className="block">
              <Button
                variant="default"
                size="sm"
                className="w-full justify-center h-11 rounded-full font-medium bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg"
              >
                <UserPlus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                <span
                  className={`transition-all duration-200 ${
                    expanded ? "opacity-100" : "opacity-0 w-0 overflow-hidden"
                  }`}
                >
                  {t('nav.register')}
                </span>
              </Button>
            </Link>
          </div>
        )}

        {/* Theme */}
        <Button
          type="button"
          variant="outline"
          onClick={toggleTheme}
          className="w-full justify-center gap-2 rounded-full h-11 border-primary/30 bg-background/70 hover:bg-primary/10 hover:text-primary shadow-sm"
        >
          {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          <span
            className={`transition-all duration-200 ${
              expanded ? "opacity-100" : "opacity-0 w-0 overflow-hidden"
            }`}
          >
            {isDarkMode ? t('settings.lightMode') : t('settings.darkMode')}
          </span>
        </Button>
      </div>
    </aside>
  );
};

export default Navigation;
