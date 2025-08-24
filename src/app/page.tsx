
"use client";

import { ChatUI } from "@/components/chat/chat-ui";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, Globe, Store, Bot, ShoppingBag, Sparkles, Linkedin, Github } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { LanguageSelector } from "@/components/language-selector";
import Link from "next/link";

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16.75 13.96c.25.13.42.2.46.28.05.09.05.4.02.75-.03.35-.2.68-.35.83-.15.15-.33.25-.53.25-.22,0-.42-.05-.63-.1a5.6,5.6,0,0,1-2.13-.89,10,10,0,0,1-3.48-3.48,5.6,5.6,0,0,1-.89-2.13c-.05-.21-.1-.4-.1-.63a.62.62,0,0,1,.25-.53c.15-.15.48-.32.83-.35.35-.03.65,0,.75.02.08,0,.2,0,.28.46s.45,1.08.48,1.16.05.1.03.18c-.03.08-.05.1-.1.15s-.12.13-.18.2a.53.53,0,0,0-.2.42c0,.13.03.25.08.35a7.42,7.42,0,0,0,3.32,3.32c.1.05.22.08.35.08a.53.53,0,0,0,.42-.2c.07-.06.12-.13.15-.18s.05-.1.18-.1.13.03,1.16.48Z" />
      <path d="M12.06,2.25A10,10,0,0,0,3.81,15.68l-1.56,5.6,5.78-1.53A10,10,0,1,0,12.06,2.25h0M9.79,18.47a8.39,8.39,0,0,1-4.27-1.12l-.3-.18-3.12.82.83-3.05-.2-.31a8.39,8.39,0,0,1,6.29-9.87,8.34,8.34,0,0,1,9.81,5.4,8.4,8.4,0,0,1-5.43,9.81h0Z" />
    </svg>
  );


export default function Home() {
  const { t } = useLanguage();

  const menuItems = t("menu") || [];

  const icons = [
    <Globe key="portfolio" className="mr-2 text-primary/80" />,
    <Store key="store" className="mr-2 text-primary/80" />,
    <ShoppingBag key="affiliate" className="mr-2 text-primary/80" />,
    <Sparkles key="services" className="mr-2 text-primary/80" />,
  ];

  const menuLinks = [
    "https://web.gardeaputri.id",
    "https://lynk.id/gardeaputri.id",
    "https://affiliate.gardeaputri.id",
    "https://services.gardeaputri.id",
  ]

  return (
    <main className="relative flex flex-col items-center bg-background p-2 md:p-4 min-h-[100svh]">
      <LanguageSelector />
      {/* Header Section */}
      <header className="flex flex-col items-center text-center w-full flex-shrink-0 mb-2 md:mb-4">
        <Avatar className="h-20 w-20 mb-2 border-4 border-primary/20 shadow-lg md:h-24 md:w-24 md:mb-3">
          <AvatarImage src="https://media.licdn.com/dms/image/v2/D5603AQECHZq6Da__Sw/profile-displayphoto-shrink_800_800/B56ZQ6kia.HQAc-/0/1736149444811?e=1758758400&v=beta&t=o5JMgNJB3e7MGSnbzmLf9N8pVdlvfHk3IsHaLZAdkik" alt="Gardea" />
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Heart size={32} className="animate-heartbeat" />
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col items-center justify-center gap-1 mb-2 md:mb-3">
            <Bot className="h-7 w-7 text-primary animate-float md:h-8 md:w-8" />
            <h1 className="text-4xl font-headline font-bold text-primary md:text-5xl">
                Gardea AI Assistant
            </h1>
        </div>
        
        {/* Menu Section */}
        <div className="flex flex-col items-center gap-2 md:gap-3 w-full max-w-xs sm:max-w-sm md:max-w-md">
          {menuItems.length > 0 && (
            <div className="flex w-full justify-center gap-2 md:gap-3">
                {menuItems.slice(0,2).map((item: string, index: number) => (
                    <Button
                    key={index}
                    variant="outline"
                    className="w-full rounded-md border-muted-foreground/50 text-accent-foreground hover:bg-accent/50 transition-all text-xs md:text-sm px-2 py-2 font-semibold"
                    asChild
                    >
                     <Link href={menuLinks[index]} target="_blank" rel="noopener noreferrer">
                        {icons[index]}
                        {item}
                     </Link>
                    </Button>
                ))}
            </div>
          )}
          {menuItems.length > 2 && (
             <div className="flex w-full justify-center gap-2 md:gap-3">
                {menuItems.slice(2,4).map((item: string, index: number) => (
                    <Button
                    key={index + 2}
                    variant="outline"
                    className="w-full rounded-md border-muted-foreground/50 text-accent-foreground hover:bg-accent/50 transition-all text-xs md:text-sm px-2 py-2 font-semibold"
                    asChild
                    >
                    <Link href={menuLinks[index+2]} target="_blank" rel="noopener noreferrer">
                      {icons[index + 2]}
                      {item}
                    </Link>
                    </Button>
                ))}
            </div>
          )}
        </div>
      </header>
      
      {/* ChatUI Section */}
      <div className="w-full flex-grow flex flex-col max-w-4xl min-h-0">
        <ChatUI />
      </div>

       {/* Social Icons & Copyright */}
       <footer className="flex-shrink-0 pt-2 md:pt-4">
          <div className="flex justify-center items-center gap-3 md:gap-4">
              <Link href="https://wa.me/6281381614475" target="_blank" rel="noopener noreferrer" passHref>
                <Button variant="outline" size="icon" className="rounded-full w-10 h-10 md:w-12 md:h-12 bg-card hover:bg-accent border">
                  <WhatsAppIcon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                </Button>
              </Link>
              <Link href="https://www.linkedin.com/in/gardeaputri" target="_blank" rel="noopener noreferrer" passHref>
                <Button variant="outline" size="icon" className="rounded-full w-10 h-10 md:w-12 md:h-12 bg-card hover:bg-accent border">
                  <Linkedin className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                </Button>
              </Link>
              <Link href="https://github.com/gardeaputri" target="_blank" rel="noopener noreferrer" passHref>
                <Button variant="outline" size="icon" className="rounded-full w-10 h-10 md:w-12 md:h-12 bg-card hover:bg-accent border">
                  <Github className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                </Button>
              </Link>
          </div>
          <p className="text-xs md:text-sm text-muted-foreground mt-2 md:mt-4 flex items-center justify-center gap-1.5">
              Made with <Heart className="w-4 h-4 text-primary animate-heartbeat" /> by <span className="font-bold text-primary">gardeaputri</span>
          </p>
       </footer>
    </main>
  );
}

    