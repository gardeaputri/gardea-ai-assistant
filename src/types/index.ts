import type { ReactNode } from "react";

export type Language = "en" | "id" | "su";

export interface Message {
  id: string;
  text: ReactNode;
  sender: "user" | "bot" | "options";
}

export interface Project {
  name: string;
  description: string;
  image?: string;
  hint?: string;
}

export interface Content {
  greeting: string;
  options: string[];
  portfolio: {
    title: string;
    projects: Project[];
  };
  services: {
    title: string;
    list: string[];
  };
  contact: {
    title: string;
    info: string;
  };
  general_question_prompt: string;
  thinking: string;
  input_placeholder: string;
  language_selector_label: string;
  menu: string[];
}
