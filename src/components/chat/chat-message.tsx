"use client";

import { cn } from "@/lib/utils";
import type { Message } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function ChatMessage({ message }: { message: Message }) {
  const isBot = message.sender === "bot" || message.sender === "options";

  return (
    <div
      className={cn(
        "flex items-start gap-3 my-4 animate-in fade-in-50 slide-in-from-bottom-4 duration-500",
        { "justify-end": !isBot }
      )}
    >
      {isBot && (
        <Avatar className="h-8 w-8 border border-primary/50 shadow-lg shadow-primary/20">
          <AvatarImage src="https://placehold.co/40x40/00E5FF/0A101C.png" alt="Gardea AI" data-ai-hint="logo abstract" />
          <AvatarFallback>GA</AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "max-w-sm md:max-w-md lg:max-w-lg rounded-lg p-4 text-sm font-body border border-white/10",
          {
            "bg-secondary/50 rounded-bl-none": isBot,
            "bg-primary/90 text-primary-foreground rounded-br-none": !isBot,
          }
        )}
      >
        <div className="prose prose-sm prose-invert text-inherit">{message.text}</div>
      </div>
       {!isBot && (
        <Avatar className="h-8 w-8 border-2 border-primary/70">
          <AvatarImage src="https://placehold.co/40x40/0A101C/ffffff.png" alt="User" data-ai-hint="user avatar" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
