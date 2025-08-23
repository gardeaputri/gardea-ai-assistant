
"use client";

import { ChatUI } from "@/components/chat/chat-ui";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { LanguageSelector } from "@/components/language-selector";

export default function Home() {
  const { t } = useLanguage();

  const handleMenuClick = (option: string) => {
    // This function can be used to handle navigation later.
    // For now, it does nothing as requested.
    console.log("Menu item clicked:", option);
  };

  const menuItems = t("menu") || [];
  const row1 = menuItems.slice(0, 3);
  const row2 = menuItems.slice(3, 6);

  return (
    <main className="relative flex min-h-screen flex-col items-center bg-background p-4 space-y-4">
      <LanguageSelector />
      {/* Header Section */}
      <div className="flex flex-col items-center text-center">
        <Avatar className="h-24 w-24 mb-4 border-4 border-primary/50 shadow-lg shadow-primary/20">
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Heart size={48} />
          </AvatarFallback>
        </Avatar>
        <h1 className="text-4xl font-headline text-primary mb-4">
          Gardea AI Assistant
        </h1>
        {/* Menu Section */}
        <div className="flex flex-col items-center gap-2 mb-4">
          <div className="flex flex-wrap justify-center gap-2">
            {row1.map((item: string, index: number) => (
              <Button
                key={index}
                variant="outline"
                className="rounded-full shadow-md hover:shadow-lg hover:bg-primary/10 transition-all text-sm px-4 py-2"
                onClick={() => handleMenuClick(item)}
              >
                {item}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {row2.map((item: string, index: number) => (
              <Button
                key={index}
                variant="outline"
                className="rounded-full shadow-md hover:shadow-lg hover:bg-primary/10 transition-all text-sm px-4 py-2"
                onClick={() => handleMenuClick(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
      </div>
      
      {/* ChatUI Section */}
      <div className="w-full h-full flex-grow">
        <ChatUI />
      </div>
    </main>
  );
}
