
"use client";

import { ChatUI } from "@/components/chat/chat-ui";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, Globe, Store } from "lucide-react";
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

  const icons = [
    <Globe key="portfolio" className="mr-2" />,
    <Store key="store" className="mr-2" />,
  ];

  return (
    <main className="relative flex min-h-screen flex-col items-center bg-background p-4 space-y-4">
      <LanguageSelector />
      {/* Header Section */}
      <div className="flex flex-col items-center text-center">
        <Avatar className="h-24 w-24 mb-4 border-4 border-primary/50 shadow-lg shadow-primary/20">
          <AvatarImage src="https://media.licdn.com/dms/image/v2/D5603AQECHZq6Da__Sw/profile-displayphoto-shrink_800_800/B56ZQ6kia.HQAc-/0/1736149444811?e=1758758400&v=beta&t=o5JMgNJB3e7MGSnbzmLf9N8pVdlvfHk3IsHaLZAdkik" alt="Gardea" />
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Heart size={48} />
          </AvatarFallback>
        </Avatar>
        <h1 className="text-4xl font-headline text-primary mb-4">
          Gardea AI Assistant
        </h1>
        {/* Menu Section */}
        <div className="flex flex-wrap justify-center gap-4 mb-4">
          {menuItems.map((item: string, index: number) => (
            <Button
              key={index}
              variant="outline"
              className="rounded-md shadow-md hover:shadow-lg hover:bg-primary/10 transition-all text-base px-6 py-3 font-semibold"
              onClick={() => handleMenuClick(item)}
            >
              {icons[index]}
              {item}
            </Button>
          ))}
        </div>
      </div>
      
      {/* ChatUI Section */}
      <div className="w-full h-full flex-grow">
        <ChatUI />
      </div>
    </main>
  );
}
