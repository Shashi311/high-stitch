export interface SubscriptionFeature {
  name: string;
  included: boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  billing: "monthly" | "yearly";
  description: string;
  cta: string;
  isPreferred?: boolean;
  badge?: string;
  features: SubscriptionFeature[];
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "basic",
    name: "BASIC",
    price: 49,
    billing: "monthly",
    description:
      "For brands offering personalization on products and eager for a simplified, branded approach",
    cta: "Select Tier",
    features: [
      {
        name: "Live customization preview and placement experience for the customer",
        included: true,
      },
      {
        name: "Easy drag-and-drop management and setup tools to configure SKUs in bulk and individually",
        included: true,
      },
      {
        name: "Branded templates",
        included: true,
      },
      {
        name: "Dedicated Support",
        included: true,
      },
      {
        name: "Advanced placement tools",
        included: true,
      },
      {
        name: "Batch processing",
        included: true,
      },
      {
        name: "Custom font + design uploads",
        included: true,
      },
      {
        name: "Analytics dashboard",
        included: true,
      },
      {
        name: "Up to 100 personalized file types per month (DST, PES, SVG, JPEG, and PNG)",
        included: true,
      },
      {
        name: "API access",
        included: false,
      },
      {
        name: "Access to factory resources",
        included: false,
      },
    ],
  },
  {
    id: "pro",
    name: "PRO",
    price: 129,
    billing: "monthly",
    description:
      "For brands ready to scale personalization and manage the setup and workflow more efficiently",
    cta: "Begin Partnership",
    isPreferred: true,
    badge: "PREFERRED",
    features: [
      {
        name: "Live customization preview and placement experience for the customer",
        included: true,
      },
      {
        name: "Easy drag-and-drop management and setup tools to configure SKUs in bulk and individually",
        included: true,
      },
      {
        name: "Branded templates",
        included: true,
      },
      {
        name: "Dedicated Support",
        included: true,
      },
      {
        name: "Advanced placement tools",
        included: true,
      },
      {
        name: "Batch processing",
        included: true,
      },
      {
        name: "Custom font + design uploads",
        included: true,
      },
      {
        name: "Analytics dashboard",
        included: true,
      },
      {
        name: "Up to 250 personalized file types per month (DST, PES, SVG, JPEG, and PNG)",
        included: true,
      },
      {
        name: "API access",
        included: false,
      },
      {
        name: "Access to factory resources",
        included: false,
      },
    ],
  },
  {
    id: "premium",
    name: "PREMIUM",
    price: 249,
    billing: "monthly",
    description:
      "Built for robust, rapidly growing bespoke programs",
    cta: "Select Tier",
    features: [
      {
        name: "Live customization preview and placement experience for the customer",
        included: true,
      },
      {
        name: "Easy drag-and-drop management and setup tools to configure SKUs in bulk and individually",
        included: true,
      },
      {
        name: "Branded templates",
        included: true,
      },
      {
        name: "Dedicated Support",
        included: true,
      },
      {
        name: "Advanced placement tools",
        included: true,
      },
      {
        name: "Batch processing",
        included: true,
      },
      {
        name: "Custom font + design uploads",
        included: true,
      },
      {
        name: "Analytics dashboard",
        included: true,
      },
      {
        name: "500+ personalized file types per month (DST, PES, SVG, JPEG, and PNG)",
        included: true,
      },
      {
        name: "API access",
        included: true,
      },
      {
        name: "Access to factory resources",
        included: true,
      },
    ],
  },
];

export const YEARLY_DISCOUNT_PERCENTAGE = 20;
