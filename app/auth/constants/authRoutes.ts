export const AUTH_ROUTES = {
  LOGIN: "/auth/login",
  FORGOT_PASSWORD: "/auth/forgot-password",
  SIGNUP: "/auth/signup",
  VERIFY_EMAIL_CODE: "/auth/verify-email-code",
  PERSONAL_INFORMATION: "/auth/brand-information",
  SUBSCRIPTION: "/auth/subscription",
  PAYMENT: "/auth/payment",
} as const;

export type AuthRouteKey = keyof typeof AUTH_ROUTES;
