"use client";

import type { FormEvent } from "react";
import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/use-language";
import type { Message, Project } from "@/types";
import { ChatMessage } from "./chat-message";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, LoaderCircle, Sparkles } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { answerGeneralQuestion } from "@/ai/flows/answer-general-questions";
import { LanguageSelector } from "@/components/language-selector";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function ChatUI() {
  const { content, t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (content) {
      setMessages([
        {
          id: "init-greeting",
          sender: "bot",
          text: t("greeting"),
        },
        {
          id: "init-options",
          sender: "options",
          text: "",
        },
      ]);
    }
  }, [content, t, language]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleOptionClick = (option: string) => {
    const userMessage: Message = { id: Date.now().toString(), sender: "user", text: option };
    setMessages((prev) => [...prev.slice(0, -1), userMessage]); // Remove options and add user choice
    setIsLoading(true);

    setTimeout(() => {
      let botResponse: Message = { id: `${Date.now()}-bot`, sender: "bot", text: "..." };
      
      if (option === t("options")[0]) { // Portfolio
        botResponse.text = (
          <div className="space-y-4">
            <h3 className="font-headline text-lg text-primary">{t("portfolio", "title")}</h3>
            <div className="grid grid-cols-1 gap-4">
              {t("portfolio", "projects").map((p: Project, i: number) => (
                <Card key={i} className="bg-card/80 border-primary/20">
                  <CardHeader>
                    <CardTitle className="font-headline text-base text-primary/90">{p.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {p.image && <Image src={p.image} alt={p.name} width={300} height={200} className="rounded-md mb-2 border border-primary/10" data-ai-hint={p.hint} />}
                    <p>{p.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      } else if (option === t("options")[1]) { // Services
        botResponse.text = (
          <div>
            <h3 className="font-headline text-lg text-primary">{t("services", "title")}</h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              {t("services", "list").map((s: string, i: number) => <li key={i}>{s}</li>)}
            </ul>
          </div>
        );
      } else if (option === t("options")[2]) { // Contact
        botResponse.text = (
            <div>
              <h3 className="font-headline text-lg text-primary">{t("contact", "title")}</h3>
              <p className="whitespace-pre-wrap mt-2">{t("contact", "info")}</p>
            </div>
        );
      } else if (option === t("options")[3]) { // Ask a General Question
         botResponse.text = t("general_question_prompt");
      }
      
      setMessages((prev) => [...prev, botResponse]);
      setIsLoading(false);
    }, 500);
  };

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
    <div className="relative w-full h-screen max-w-4xl mx-auto flex flex-col p-4 md:p-6 bg-background/80 backdrop-blur-sm border border-primary/10 rounded-2xl shadow-2xl shadow-primary/10">
      <LanguageSelector />
       <div className="flex items-center justify-center gap-2">
        <Sparkles className="h-8 w-8 text-primary animate-pulse" />
        <h1 className="text-3xl font-headline text-center my-4 text-primary animate-in fade-in-50 duration-500">
            Gardea AI Interact
        </h1>
        <Sparkles className="h-8 w-8 text-primary animate-pulse" />
      </div>
      <ScrollArea className="flex-grow w-full rounded-lg border border-primary/10 bg-white/50 p-4" ref={scrollAreaRef}>
        <div className="px-4">
          {messages.map((message, index) =>
            message.sender === "options" ? (
              <div key={message.id} className="flex flex-wrap gap-2 my-4 justify-start animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
                {t("options").map((option: string) => (
                  <Button key={option} variant="outline" className="bg-secondary/80 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground shadow-md hover:shadow-lg transition-all" onClick={() => handleOptionClick(option)}>
                    {option}
                  </Button>
                ))}
              </div>
            ) : (
              <ChatMessage key={message.id} message={message} />
            )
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
      <form onSubmit={handleSubmit} className="mt-4">
        <div className="relative">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t("input_placeholder")}
            className="h-12 pr-12 rounded-lg bg-white/90 border-primary/20 text-base focus:ring-primary focus:ring-2 shadow-inner"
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
        </div>
      </form>
    </div>
  );
}
