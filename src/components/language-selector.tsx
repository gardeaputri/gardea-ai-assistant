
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
  const { language, setLanguage } = useLanguage();

  return (
    <div className="absolute top-2 right-2 md:top-4 md:right-4 z-10">
      <Select
        value={language}
        onValueChange={(value) => setLanguage(value as Language)}
      >
        <SelectTrigger className="w-10 h-10 md:w-12 md:h-12 p-0 flex items-center justify-center bg-card rounded-full border-0">
          <Languages className="h-5 w-5 md:h-6 md:w-6 text-primary" />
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
