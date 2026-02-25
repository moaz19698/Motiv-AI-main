import { useEffect, useMemo, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { useLanguage } from "@/i18n";
import {
  createExampleNotifications,
  useNotificationsStore,
  type AppNotification,
} from "@/services/notificationsService";

type FilterTab = "all" | "unread" | "read";

const isUnread = (n: AppNotification) => !n.readAt;

const NotificationsPopover = () => {
  const { t, language, isRTL } = useLanguage();
  const { notifications, markAsRead, markAllAsRead, seedIfEmpty } = useNotificationsStore();

  const [tab, setTab] = useState<FilterTab>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    seedIfEmpty(createExampleNotifications());
  }, [seedIfEmpty]);

  const unreadCount = useMemo(
    () => notifications.filter(isUnread).length,
    [notifications]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const byTab = notifications.filter((n) => {
      if (tab === "unread") return isUnread(n);
      if (tab === "read") return !isUnread(n);
      return true;
    });

    if (!q) return byTab;

    return byTab.filter((n) => {
      const title = t(n.titleKey).toLowerCase();
      const body = t(n.bodyKey).toLowerCase();
      return title.includes(q) || body.includes(q);
    });
  }, [notifications, query, tab, t]);

  const formatTime = (iso: string) => {
    const locale = language === "ar" ? "ar-EG" : "en-US";
    const date = new Date(iso);

    return new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const typeDotClass = (type: AppNotification["type"]) => {
    switch (type) {
      case "success":
        return "bg-success";
      case "warning":
        return "bg-yellow-500";
      default:
        return "bg-primary";
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative h-9 w-9"
          aria-label={t("notifications.ui.open")}
          title={t("notifications.ui.open")}
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <Badge
              variant="default"
              className="absolute -top-1 -right-1 h-5 min-w-5 px-1 text-[10px] leading-4 justify-center"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align={isRTL ? "start" : "end"}
        sideOffset={10}
        className="w-[360px] p-0"
      >
        <Card className="border-0 shadow-none">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="text-base">{t("notifications.ui.title")}</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="h-8"
              >
                <CheckCheck className={isRTL ? "ml-2 h-4 w-4" : "mr-2 h-4 w-4"} />
                {t("notifications.ui.markAllRead")}
              </Button>
            </div>

            <div className="space-y-2">
              <Tabs value={tab} onValueChange={(v) => setTab(v as FilterTab)}>
                <TabsList className="grid grid-cols-3 w-full">
                  <TabsTrigger value="all">{t("notifications.ui.tabs.all")}</TabsTrigger>
                  <TabsTrigger value="unread">{t("notifications.ui.tabs.unread")}</TabsTrigger>
                  <TabsTrigger value="read">{t("notifications.ui.tabs.read")}</TabsTrigger>
                </TabsList>
              </Tabs>

              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("notifications.ui.searchPlaceholder")}
              />
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            <ScrollArea className="h-[340px]">
              <div className="space-y-2">
                {filtered.length === 0 ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    {t("notifications.ui.empty")}
                  </div>
                ) : (
                  filtered.map((n) => {
                    const unread = isUnread(n);
                    return (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => markAsRead(n.id)}
                        className={`w-full text-left rounded-lg border px-3 py-3 transition-colors hover:bg-accent/40 ${
                          unread ? "border-primary/20" : "border-border"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className={`h-2 w-2 rounded-full ${typeDotClass(n.type)}`} />
                              <div className="font-medium text-sm truncate">{t(n.titleKey)}</div>
                              {unread && (
                                <span
                                  className="h-2 w-2 rounded-full bg-primary"
                                  aria-label={t("notifications.ui.unread")}
                                  title={t("notifications.ui.unread")}
                                />
                              )}
                            </div>
                            <div className="text-xs text-muted-foreground line-clamp-2 mt-1">
                              {t(n.bodyKey)}
                            </div>
                          </div>
                          <div className="text-[11px] text-muted-foreground whitespace-nowrap">
                            {formatTime(n.createdAt)}
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
};

export default NotificationsPopover;
