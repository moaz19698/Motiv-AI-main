import { useMemo, useRef, useState } from "react";
import { MessageCircle, Send } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { useLanguage } from "@/i18n";
import { createChatId, useChatbotStore, type ChatMessage } from "@/services/chatbotService";

const ChatbotSheet = () => {
  const { t, isRTL, dir, language } = useLanguage();
  const { messages, addMessage } = useChatbotStore();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");

  const endRef = useRef<HTMLDivElement | null>(null);

  const quickReplies = useMemo(
    () => [
      t("chat.quickReplies.productivity"),
      t("chat.quickReplies.suggestTasks"),
      t("chat.quickReplies.breakGoal"),
    ],
    [t]
  );

  const formatTime = (iso: string) => {
    const locale = language === "ar" ? "ar-EG" : "en-US";
    return new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit" }).format(
      new Date(iso)
    );
  };

  const scrollToBottom = () => {
    requestAnimationFrame(() => endRef.current?.scrollIntoView({ behavior: "smooth" }));
  };

  const createBotReply = (text: string): string => {
    const lower = text.toLowerCase();

    if (lower.includes("إنتاج") || lower.includes("product")) {
      return t("chat.responses.productivity");
    }
    if (lower.includes("هدف") || lower.includes("goal")) {
      return t("chat.responses.goal");
    }
    if (lower.includes("مهمة") || lower.includes("task")) {
      return t("chat.responses.tasks");
    }

    return t("chat.responses.default");
  };

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: createChatId("user"),
      role: "user",
      content: trimmed,
      createdAt: new Date().toISOString(),
    };

    addMessage(userMsg);
    setInput("");
    scrollToBottom();

    // Mock bot reply
    const botMsg: ChatMessage = {
      id: createChatId("bot"),
      role: "bot",
      content: createBotReply(trimmed),
      createdAt: new Date(Date.now() + 400).toISOString(),
    };

    setTimeout(() => {
      addMessage(botMsg);
      scrollToBottom();
    }, 450);
  };

  return (
    <>
      {/* Floating button */}
      <Button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 ${isRTL ? "left-6" : "right-6"} h-14 w-14 rounded-full bg-gradient-ai shadow-lg hover:shadow-xl transition-all duration-300 z-40`}
        aria-label={t("chat.open")}
        title={t("chat.open")}
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side={isRTL ? "left" : "right"} className="p-0 w-full sm:max-w-md" dir={dir}>
          <div className={`h-full flex flex-col ${isRTL ? "rtl" : "ltr"}`}>
            <SheetHeader className="p-4 pb-2 border-b">
              <div className="flex items-center justify-between gap-2">
                <SheetTitle className="flex items-center gap-2">
                  {t("chat.title")}
                  <Badge variant="secondary">{t("chat.badge")}</Badge>
                </SheetTitle>
              </div>
              <SheetDescription>{t("chat.subtitle")}</SheetDescription>
            </SheetHeader>

            <div className="p-3 border-b">
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((q) => (
                  <Button
                    key={q}
                    variant="secondary"
                    size="sm"
                    onClick={() => send(q)}
                  >
                    {q}
                  </Button>
                ))}
              </div>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-3">
                {messages.length === 0 ? (
                  <div className="text-sm text-muted-foreground text-center py-8">
                    {t("chat.empty")}
                  </div>
                ) : (
                  messages.map((m) => {
                    const isUser = m.role === "user";
                    return (
                      <div key={m.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                            isUser ? "bg-primary text-primary-foreground" : "bg-muted"
                          }`}
                        >
                          <div className="whitespace-pre-wrap">{m.content}</div>
                          <div className={`text-[11px] mt-1 opacity-70 ${isRTL ? "text-left" : "text-right"}`}>
                            {formatTime(m.createdAt)}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={endRef} />
              </div>
            </ScrollArea>

            <div className="border-t p-3">
              <div className="flex gap-2 items-end">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t("chat.inputPlaceholder")}
                  className="min-h-[44px] max-h-32 resize-none"
                  dir={dir}
                />
                <Button
                  onClick={() => send(input)}
                  disabled={!input.trim()}
                  className="h-11"
                >
                  <Send className={isRTL ? "ml-2 h-4 w-4" : "mr-2 h-4 w-4"} />
                  {t("chat.send")}
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default ChatbotSheet;
