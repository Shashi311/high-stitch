"use client";

import { useState } from "react";
import { SUBSCRIPTION_PLANS, YEARLY_DISCOUNT_PERCENTAGE } from "@/constants/subscriptionPlans";
import Button from "./ui/Button";
import { Check } from "lucide-react";

interface PlansComparisonProps {
  onSelectPlan?: (planId: string) => void;
  showFreeTrialCard?: boolean;
}

export default function PlansComparison({
  onSelectPlan,
  showFreeTrialCard = true,
}: PlansComparisonProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const getPrice = (basePrice: number) => {
    if (billingCycle === "yearly") {
      return Math.floor(basePrice * 12 * (1 - YEARLY_DISCOUNT_PERCENTAGE / 100));
    }
    return basePrice;
  };

  const getMonthlyPrice = (basePrice: number) => {
    if (billingCycle === "yearly") {
      return Math.floor((basePrice * 12 * (1 - YEARLY_DISCOUNT_PERCENTAGE / 100)) / 12);
    }
    return basePrice;
  };

  return (
    <div className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--text-dark)] mb-4">
            PLANS THAT GROW WITH YOUR BUSINESS
          </h1>
          <p className="text-lg text-[var(--text-secondary)] mb-8">
            Plans designed to fuel growth and create a more efficient workflow
          </p>

          {/* Free Trial Card */}
          {showFreeTrialCard && (
            <div className="bg-[var(--bg-light-gray)] border border-[var(--border-color)] rounded-2xl p-6 mb-12 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-left">
                  <h3 className="font-bold text-lg text-[var(--text-dark)] mb-1">
                    TRY HIGH STITCH
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Explore core personalization features before upgrading.
                  </p>
                </div>
                <span className="px-4 py-1 bg-white border border-[var(--border-color)] rounded-full text-xs font-semibold text-[var(--text-dark)]">
                  LIMITED ACCESS
                </span>
                <div className="flex-shrink-0">
                  <p className="text-sm text-[var(--text-dark)] font-semibold">
                    10 custom file downloads (DSTs for embroidery, SVG, or PNG)
                  </p>
                  <Button className="mt-2 w-full sm:w-auto" variant="outline">
                    Start Free Trial
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-6 mb-12">
          <span className="text-[var(--text-dark)] font-semibold">Monthly</span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              billingCycle === "yearly"
                ? "bg-[var(--primary-dark)]"
                : "bg-[var(--border-color)]"
            }`}
            aria-label="Toggle billing cycle"
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                billingCycle === "yearly" ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
          <span className="text-[var(--text-dark)] font-semibold">Yearly</span>
          {billingCycle === "yearly" && (
            <span className="ml-2 px-3 py-1 bg-[var(--primary-dark)] text-white text-xs font-bold rounded-full">
              Save {YEARLY_DISCOUNT_PERCENTAGE}%
            </span>
          )}
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl border transition-all duration-300 ${
                plan.isPreferred
                  ? "border-[var(--primary-dark)] bg-[var(--primary-dark)] text-white md:scale-105 shadow-lg"
                  : "border-[var(--border-color)] bg-white text-[var(--text-dark)]"
              } p-8 flex flex-col`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-white text-[var(--primary-dark)] px-4 py-1 rounded-full text-xs font-bold">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-2xl font-bold mb-3">{plan.name}</h3>

              {/* Description */}
              <p
                className={`text-sm mb-6 flex-grow ${
                  plan.isPreferred ? "text-gray-100" : "text-[var(--text-secondary)]"
                }`}
              >
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">${getMonthlyPrice(plan.price)}</span>
                  <span className={plan.isPreferred ? "text-gray-100" : "text-[var(--text-secondary)]"}>
                    /MONTH
                  </span>
                </div>
                {billingCycle === "yearly" && (
                  <p className={`text-sm mt-2 ${plan.isPreferred ? "text-gray-100" : "text-[var(--text-secondary)]"}`}>
                    Billed ${getPrice(plan.price)} yearly
                  </p>
                )}
              </div>

              {/* CTA Button */}
              <Button
                onClick={() => onSelectPlan?.(plan.id)}
                className="w-full mb-8"
                variant={plan.isPreferred ? "default" : "outline"}
              >
                {plan.cta}
              </Button>

              {/* Features List */}
              <div className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    {feature.included ? (
                      <Check
                        className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          plan.isPreferred ? "text-white" : "text-[var(--primary-dark)]"
                        }`}
                      />
                    ) : (
                      <div
                        className={`w-5 h-5 flex-shrink-0 mt-0.5 rounded-full border-2 ${
                          plan.isPreferred ? "border-gray-300" : "border-[var(--border-color)]"
                        }`}
                      />
                    )}
                    <span
                      className={`text-sm ${
                        feature.included
                          ? plan.isPreferred
                            ? "text-white"
                            : "text-[var(--text-dark)]"
                          : plan.isPreferred
                            ? "text-gray-300"
                            : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
