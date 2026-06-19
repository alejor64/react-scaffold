export const APP_ROLES = {
  ADMIN: "ADMIN",
  USER: "USER",
} as const;

export type AppRole = (typeof APP_ROLES)[keyof typeof APP_ROLES];

export const APP_ROLE_TYPES = Object.values(APP_ROLES) as [AppRole, ...AppRole[]];
