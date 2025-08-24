
"use client";

import type { FormEvent } from "react";
import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/use-language";
import type { Message, Project } from "@/types";
import { ChatMessage } from "./chat-message";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, LoaderCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { answerGeneralQuestion } from "@/ai/flows/answer-general-questions";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { cn } from "@/lib/utils";

export function ChatUI() {
  const { content, t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [showOptions, setShowOptions] = useState(false);

  const handleOptionClick = (option: string) => {
    const userMessage: Message = { id: Date.now().toString(), sender: "user", text: option };
    setMessages((prev) => [...prev, userMessage]); 
    setShowOptions(false); // Hide options after one is clicked
    setIsLoading(true);

    setTimeout(async () => {
      let botResponse: Message = { id: `${Date.now()}-bot`, sender: "bot", text: "..." };
      
      const options = t("options") || [];
      if (option === options[2]) { // My creations
        botResponse.text = (
          <div className="space-y-4">
            <h3 className="font-headline text-lg text-primary">{t("portfolio", "title")}</h3>
            <div className="grid grid-cols-1 gap-4">
              {t("portfolio", "projects").map((p: Project, i: number) => (
                <Card key={i} className="bg-card border">
                  <CardHeader>
                    <CardTitle className="font-headline text-base text-primary/90">{p.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {p.image && <Image src={p.image} alt={p.name} width={300} height={200} className="rounded-md mb-2 border" data-ai-hint={p.hint} />}
                    <p>{p.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      } else if (option === options[1]) { // What I do
        botResponse.text = (
          <div>
            <h3 className="font-headline text-lg text-primary">{t("services", "title")}</h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              {t("services", "list").map((s: string, i: number) => <li key={i}>{s}</li>)}
            </ul>
          </div>
        );
      } else if (option === options[0]) { // Who is Gardea?
          const question = language === 'id' ? 'Siapa Gardea?' : (language === 'su' ? 'Saha Gardea?' : 'Who is Gardea?');
          try {
            const response = await answerGeneralQuestion({ question });
            botResponse.text = response.answer;
          } catch (error) {
            botResponse.text = "Sorry, I couldn't fetch that information right now.";
          }
      } else if (option === options[3]) { // Ask me anything
         botResponse.text = t("general_question_prompt");
      }
      
      setMessages((prev) => [...prev, botResponse]);
      setIsLoading(false);
    }, 500);
  };
  
  const options = t("options") || [];

  useEffect(() => {
    if (content) {
      setMessages([
        {
          id: "init-greeting",
          sender: "bot",
          text: (
            <div>
              <p className="text-sm md:text-base">{t("greeting")}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {options.map((option: string) => (
                  <Button
                    key={option}
                    variant="outline"
                    size="sm"
                    className="bg-card hover:bg-accent text-xs md:text-sm"
                    onClick={() => handleOptionClick(option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </div>
          ),
        },
      ]);
    }
  }, [content, t, language]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollableNode = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (scrollableNode) {
        scrollableNode.scrollTo({
          top: scrollableNode.scrollHeight,
          behavior: "smooth",
        });
      }
    }
  }, [messages]);



  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await answerGeneralQuestion({ question: input });
      const botMessage: Message = { id: `${Date.now()}-bot`, sender: "bot", text: response.answer };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = { id: `${Date.now()}-error`, sender: "bot", text: "Sorry, I encountered an error. Please try again." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full h-full max-w-4xl mx-auto flex flex-col bg-card border rounded-2xl shadow-lg flex-grow">
       
      <ScrollArea className="flex-grow w-full rounded-lg bg-background" ref={scrollAreaRef}>
        <div className="p-4">
          {messages.map((message) =>
             <ChatMessage key={message.id} message={message} />
          )}

          {isLoading && !messages.some(m => m.id === 'loading') && (
            <ChatMessage message={{id: 'loading', sender: 'bot', text: (
              <div className="flex items-center gap-2">
                <LoaderCircle className="w-4 h-4 animate-spin text-primary"/>
                {t('thinking')}
              </div>
            )}} />
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t bg-card rounded-b-2xl">
        <form onSubmit={handleSubmit} className="relative">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("input_placeholder")}
              className="h-12 pr-12 rounded-lg bg-background border text-base focus:ring-primary focus:ring-2 shadow-inner"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 bg-primary hover:bg-primary/80 rounded-full"
              disabled={isLoading || !input.trim()}
            >
              <Send className="h-5 w-5" />
            </Button>
        </form>
      </div>
    </div>
  );
}

    