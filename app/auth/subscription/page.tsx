"use client";

import { useRouter } from "next/navigation";
import PlansComparison from "@/components/PlansComparison";
import { AUTH_ROUTES } from "../constants/authRoutes";

export default function SubscriptionPage() {
  const router = useRouter();

  const handleSelectPlan = (planId: string) => {
    // Store selected plan in sessionStorage or context
    sessionStorage.setItem("selectedPlan", planId);
    // Navigate to payment page
    router.push(AUTH_ROUTES.PAYMENT);
  };

  return (
    <main className="min-h-screen bg-white">
      <PlansComparison onSelectPlan={handleSelectPlan} showFreeTrialCard={true} />
    </main>
  );
}
