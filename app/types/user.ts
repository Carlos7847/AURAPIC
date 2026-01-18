// User types matching backend schema
export interface User {
  id: string;
  email: string;
  fullName: string | null;
  role: UserRole;
  status: UserStatus;
  emailVerifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = "USER" | "ADMIN" | "SUPPORT";
export type UserStatus = "ACTIVE" | "PENDING" | "SUSPENDED" | "DELETED";

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  creditsRemaining: number;
  currentPeriodStart: string;
  currentPeriodEnd: string | null;
}

export type SubscriptionPlan = "FREE" | "PRO" | "BUSINESS";
export type SubscriptionStatus = "ACTIVE" | "CANCELLED" | "PAST_DUE";
