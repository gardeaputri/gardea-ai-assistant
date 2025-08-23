
"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/hooks/use-language";
import { Languages } from "lucide-react";
import type { Language } from "@/types";

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="absolute top-4 right-4 z-10">
      <Select
        value={language}
        onValueChange={(value) => setLanguage(value as Language)}
      >
        <SelectTrigger className="w-[180px] bg-background/50 border-primary/20">
          <Languages className="mr-2 h-4 w-4" />
          <SelectValue placeholder={t("language_selector_label")} />
        </SelectTrigger>
        <SelectContent className="bg-background/80 backdrop-blur-md border-primary/20">
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="id">Bahasa Indonesia</SelectItem>
          <SelectItem value="su">Basa Sunda</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
