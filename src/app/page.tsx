
"use client";

import { ChatUI } from "@/components/chat/chat-ui";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";

export default function Home() {
  const [showChat, setShowChat] = useState(false);
  const { t } = useLanguage();

  const handleMenuClick = (option: string) => {
    // For now, all menu options will open the chat.
    // This can be expanded later to show different content.
    setShowChat(true);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      {!showChat ? (
        <div className="flex flex-col items-center text-center animate-in fade-in-50 duration-500">
          <Avatar className="h-24 w-24 mb-4 border-4 border-primary/50 shadow-lg shadow-primary/20">
            <AvatarFallback className="bg-primary text-primary-foreground">
              <Heart size={48} />
            </AvatarFallback>
          </Avatar>
          <h1 className="text-4xl font-headline text-primary mb-4">
            Gardea AI Assistant
          </h1>
          <div className="flex flex-col space-y-3 w-full max-w-xs">
            {t("menu").map((item: string, index: number) => (
               <Button 
                key={index} 
                variant="default"
                className="w-full text-lg py-6 rounded-lg shadow-md hover:shadow-lg transition-all"
                onClick={() => handleMenuClick(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
      ) : (
         <ChatUI />
      )}
    </main>
  );
}
