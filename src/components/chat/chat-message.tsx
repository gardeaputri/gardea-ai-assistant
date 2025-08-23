
"use client";

import { cn } from "@/lib/utils";
import type { Message } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, User } from "lucide-react";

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
        <Avatar className="h-8 w-8 border-2 border-primary/20 shadow-sm">
           <AvatarImage src="https://media.licdn.com/dms/image/v2/D5603AQECHZq6Da__Sw/profile-displayphoto-shrink_800_800/B56ZQ6kia.HQAc-/0/1736149444811?e=1758758400&v=beta&t=o5JMgNJB3e7MGSnbzmLf9N8pVdlvfHk3IsHaLZAdkik" alt="Gardea" />
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Heart size={18} className="animate-heartbeat" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "max-w-sm md:max-w-md lg:max-w-lg rounded-xl p-4 text-sm font-body border shadow-sm",
          {
            "bg-secondary rounded-bl-none text-secondary-foreground": isBot,
            "bg-primary text-primary-foreground rounded-br-none": !isBot,
          }
        )}
      >
        <div className="prose prose-sm prose-p:text-inherit prose-strong:text-inherit prose-headings:text-inherit text-inherit">
          {message.text}
        </div>
      </div>
       {!isBot && (
        <Avatar className="h-8 w-8 border-2 border-primary/50">
          <AvatarFallback className="bg-muted text-muted-foreground">
            <User size={18} />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
