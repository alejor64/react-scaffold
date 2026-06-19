import { APP_ROLES } from "@/lib/config/app-roles";
import type { AppRole } from "@/lib/config/app-roles";

export const ROUTES = {
  LANDING: "/",
  LOGIN: "/login",
  HOME: "/home",
} as const;

export const ROLE_DEFAULT_ROUTES: Record<AppRole, string> = {
  [APP_ROLES.ADMIN]: ROUTES.HOME,
  [APP_ROLES.USER]: ROUTES.HOME,
};

export function getDefaultRoute(roleName: string): string {
  return ROLE_DEFAULT_ROUTES[roleName as AppRole] ?? ROUTES.HOME;
}
