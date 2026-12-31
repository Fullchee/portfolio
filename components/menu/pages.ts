import {
  BriefcaseBusiness,
  FileText,
  House,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface MenuPage {
  label: string;
  href: string;
  icon: LucideIcon;
  /** A file has no route, so the router can't open it. */
  isFile?: boolean;
}

export const homePage: MenuPage = { label: "Home", href: "/", icon: House };

export const innerPages: MenuPage[] = [
  { label: "Work", href: "/work", icon: BriefcaseBusiness },
  { label: "Uses", href: "/uses", icon: Wrench },
  { label: "How I use AI", href: "/ai", icon: Sparkles },
  { label: "Resume", href: "/assets/Fullchee-Resume.pdf", icon: FileText, isFile: true },
];
