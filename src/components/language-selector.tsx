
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
    <div className="absolute top-2 right-2 md:top-4 md:right-4 z-10">
      <Select
        value={language}
        onValueChange={(value) => setLanguage(value as Language)}
      >
        <SelectTrigger className="w-[140px] md:w-[180px] bg-card border h-9 md:h-10">
          <Languages className="mr-2 h-4 w-4" />
          <SelectValue placeholder={t("language_selector_label")} />
        </SelectTrigger>
        <SelectContent className="bg-popover backdrop-blur-md">
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="id">Bahasa Indonesia</SelectItem>
          <SelectItem value="su">Basa Sunda</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
