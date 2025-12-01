import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/hooks/useAuth";
import { EmptyState } from "@/components/ui/empty-state";
import { ChatMessageSkeleton } from "@/components/ui/loading-skeleton";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { 
  MessageSquare, 
  Send,
  Search,
  MoreVertical,
  Check,
  CheckCheck
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr, enUS, ar } from "date-fns/locale";

interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantRole: string;
  participantImage?: string;
  lastMessage: string;
  lastMessageAt: Date;
  unreadCount: number;
}

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  isRead: boolean;
  createdAt: Date;
}

export default function Messages() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageText, setMessageText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getLocale = () => {
    switch (language) {
      case "ar": return ar;
      case "en": return enUS;
      default: return fr;
    }
  };

  const { data: conversations } = useQuery<Conversation[]>({
    queryKey: ["/api/conversations"],
  });

  const { data: messages, isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/messages", selectedConversation],
    enabled: !!selectedConversation,
  });

  const mockConversations: Conversation[] = conversations || [
    {
      id: "1",
      participantId: "u1",
      participantName: "Boutique Mode",
      participantRole: "commercant",
      lastMessage: "Votre commande est prête pour la livraison",
      lastMessageAt: new Date(),
      unreadCount: 2,
    },
    {
      id: "2",
      participantId: "u2",
      participantName: "Ahmed Livreur",
      participantRole: "livreur",
      lastMessage: "Je suis en route vers votre adresse",
      lastMessageAt: new Date(Date.now() - 3600000),
      unreadCount: 0,
    },
    {
      id: "3",
      participantId: "u3",
      participantName: "Tech Store",
      participantRole: "commercant",
      lastMessage: "Merci pour votre achat !",
      lastMessageAt: new Date(Date.now() - 86400000),
      unreadCount: 0,
    },
  ];

  const mockMessages: Message[] = messages || [
    {
      id: "1",
      senderId: "u1",
      receiverId: "me",
      content: "Bonjour, votre commande CMD-2024-001 est prête !",
      isRead: true,
      createdAt: new Date(Date.now() - 7200000),
    },
    {
      id: "2",
      senderId: "me",
      receiverId: "u1",
      content: "Super, merci ! Quand sera-t-elle livrée ?",
      isRead: true,
      createdAt: new Date(Date.now() - 3600000),
    },
    {
      id: "3",
      senderId: "u1",
      receiverId: "me",
      content: "Le livreur passera aujourd'hui entre 14h et 16h",
      isRead: true,
      createdAt: new Date(Date.now() - 1800000),
    },
    {
      id: "4",
      senderId: "u1",
      receiverId: "me",
      content: "Votre commande est prête pour la livraison",
      isRead: false,
      createdAt: new Date(),
    },
  ];

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      return apiRequest("POST", "/api/messages", {
        receiverId: selectedConversation,
        content,
      });
    },
    onSuccess: () => {
      setMessageText("");
      queryClient.invalidateQueries({ queryKey: ["/api/messages", selectedConversation] });
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
    },
  });

  const handleSendMessage = () => {
    if (messageText.trim() && selectedConversation) {
      sendMessageMutation.mutate(messageText.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mockMessages]);

  const filteredConversations = mockConversations.filter((c) =>
    c.participantName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedConversationData = mockConversations.find((c) => c.id === selectedConversation);

  const getRoleLabel = (role: string) => {
    const labels: Record<string, Record<string, string>> = {
      commercant: { fr: "Commerçant", en: "Merchant", ar: "تاجر" },
      livreur: { fr: "Livreur", en: "Driver", ar: "عامل توصيل" },
      client: { fr: "Client", en: "Client", ar: "عميل" },
    };
    return labels[role]?.[language] || role;
  };

  return (
    <div className="h-[calc(100vh-8rem)] p-6">
      <h1 className="font-heading text-3xl font-bold mb-6">{t("nav.messages")}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100%-4rem)]">
        <Card className="md:col-span-1 flex flex-col">
          <CardHeader className="pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t("common.search")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-conversations"
              />
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-hidden">
            <ScrollArea className="h-full">
              {filteredConversations.length === 0 ? (
                <EmptyState
                  icon={MessageSquare}
                  title={t("common.noResults")}
                  className="py-8"
                />
              ) : (
                <div className="space-y-1 p-2">
                  {filteredConversations.map((conversation) => (
                    <button
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation.id)}
                      className={`w-full p-3 rounded-lg text-left transition-colors ${
                        selectedConversation === conversation.id
                          ? "bg-primary/10"
                          : "hover:bg-muted"
                      }`}
                      data-testid={`conversation-${conversation.id}`}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar>
                          <AvatarImage src={conversation.participantImage} />
                          <AvatarFallback>
                            {conversation.participantName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium truncate">
                              {conversation.participantName}
                            </span>
                            <span className="text-xs text-muted-foreground shrink-0">
                              {formatDistanceToNow(new Date(conversation.lastMessageAt), { 
                                addSuffix: false, 
                                locale: getLocale() 
                              })}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-2 mt-0.5">
                            <p className="text-sm text-muted-foreground truncate">
                              {conversation.lastMessage}
                            </p>
                            {conversation.unreadCount > 0 && (
                              <span className="h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center shrink-0">
                                {conversation.unreadCount}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {getRoleLabel(conversation.participantRole)}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 flex flex-col">
          {selectedConversation && selectedConversationData ? (
            <>
              <CardHeader className="flex flex-row items-center justify-between gap-4 pb-3 border-b">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={selectedConversationData.participantImage} />
                    <AvatarFallback>
                      {selectedConversationData.participantName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{selectedConversationData.participantName}</h3>
                    <p className="text-sm text-muted-foreground">
                      {getRoleLabel(selectedConversationData.participantRole)}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </CardHeader>
              
              <CardContent className="flex-1 p-4 overflow-hidden">
                <ScrollArea className="h-full pr-4">
                  {messagesLoading ? (
                    <div className="space-y-4">
                      <ChatMessageSkeleton align="left" />
                      <ChatMessageSkeleton align="right" />
                      <ChatMessageSkeleton align="left" />
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {mockMessages.map((message) => {
                        const isMine = message.senderId === "me";
                        return (
                          <div
                            key={message.id}
                            className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`max-w-[70%] rounded-2xl p-3 ${
                                isMine
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted"
                              }`}
                              data-testid={`message-${message.id}`}
                            >
                              <p className="text-sm">{message.content}</p>
                              <div
                                className={`flex items-center gap-1 mt-1 text-xs ${
                                  isMine ? "text-primary-foreground/70" : "text-muted-foreground"
                                }`}
                              >
                                <span>
                                  {formatDistanceToNow(new Date(message.createdAt), { 
                                    addSuffix: false, 
                                    locale: getLocale() 
                                  })}
                                </span>
                                {isMine && (
                                  message.isRead ? (
                                    <CheckCheck className="h-3 w-3" />
                                  ) : (
                                    <Check className="h-3 w-3" />
                                  )
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      <div ref={messagesEndRef} />
                    </div>
                  )}
                </ScrollArea>
              </CardContent>

              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <Input
                    placeholder={t("message.type")}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1"
                    data-testid="input-message"
                  />
                  <Button 
                    onClick={handleSendMessage}
                    disabled={!messageText.trim() || sendMessageMutation.isPending}
                    data-testid="button-send"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <EmptyState
                icon={MessageSquare}
                title={language === "fr" ? "Sélectionnez une conversation" : 
                       language === "en" ? "Select a conversation" : "اختر محادثة"}
                description={language === "fr" 
                  ? "Choisissez une conversation pour commencer à discuter" 
                  : language === "en"
                    ? "Choose a conversation to start chatting"
                    : "اختر محادثة لبدء الدردشة"
                }
              />
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
