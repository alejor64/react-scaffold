import { Home } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ROUTES } from "@/lib/config/routes";

export interface NavItem {
  key: string;
  label: string;
  to: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "home", label: "nav.home", to: ROUTES.HOME, icon: Home },
];
