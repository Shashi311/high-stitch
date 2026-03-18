"use client";

import { useState, useEffect } from "react";
import { SUBSCRIPTION_PLANS } from "@/constants/subscriptionPlans";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Link from "next/link";
import { Check } from "lucide-react";

export default function PaymentPage() {
  const [selectedPlanId, setSelectedPlanId] = useState<string>("");
  const [formData, setFormData] = useState({
    cardholderName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    saveCard: false,
  });

  useEffect(() => {
    // Get selected plan from sessionStorage
    const storedPlanId = sessionStorage.getItem("selectedPlan");
    if (storedPlanId) {
      setSelectedPlanId(storedPlanId);
    }
  }, []);

  const selectedPlan = SUBSCRIPTION_PLANS.find((plan) => plan.id === selectedPlanId);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle payment submission
    console.log("Payment submitted:", formData);
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    const chunks = cleaned.match(/\d{1,4}/g) || [];
    return chunks.join(" ");
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
    }
    return cleaned;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData((prev) => ({
      ...prev,
      cardNumber: formatted,
    }));
  };

  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    setFormData((prev) => ({
      ...prev,
      expiryDate: formatted,
    }));
  };

  const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    setFormData((prev) => ({
      ...prev,
      cvv: value,
    }));
  };

  return (
    <main className="min-h-screen bg-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-[var(--text-dark)] mb-4">
          ADD PAYMENT METHOD
        </h1>
        <p className="text-center text-[var(--text-secondary)] mb-12 max-w-2xl mx-auto">
          A payment method is required to activate your High Stitch account. Your card will be
          securely stored and charged according to your selected plan.
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Billing Summary */}
          <div className="flex flex-col">
            <div className="bg-white border border-[var(--border-color)] rounded-2xl p-8 flex-grow">
              <h2 className="text-2xl font-bold text-[var(--text-dark)] mb-8">BILLING SUMMARY</h2>

              {selectedPlan ? (
                <>
                  <div className="space-y-6 mb-8">
                    <div className="flex justify-between items-center pb-4 border-b border-[var(--border-color)]">
                      <span className="text-[var(--text-secondary)]">Plan</span>
                      <span className="font-bold text-[var(--text-dark)]">{selectedPlan.name}</span>
                    </div>

                    <div className="flex justify-between items-center pb-4 border-b border-[var(--border-color)]">
                      <span className="text-[var(--text-secondary)]">Billing Cycle</span>
                      <span className="font-bold text-[var(--text-dark)]">MONTHLY</span>
                    </div>

                    <div className="flex justify-between items-center pb-4 border-b border-[var(--border-color)]">
                      <span className="text-[var(--text-secondary)]">Subtotal</span>
                      <span className="font-bold text-[var(--text-dark)]">
                        ${selectedPlan.price.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center pb-4 border-b border-[var(--border-color)]">
                      <span className="text-[var(--text-secondary)]">Tax (0%)</span>
                      <span className="font-bold text-[var(--text-dark)]">$0.00</span>
                    </div>
                  </div>

                  <div className="bg-[var(--bg-light-gray)] rounded-lg p-4 mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold text-[var(--text-dark)]">TOTAL DUE NOW</span>
                      <span className="text-2xl font-bold text-[var(--primary-dark)]">
                        ${selectedPlan.price.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 items-start mb-6">
                    <Check className="w-5 h-5 text-[var(--primary-dark)] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[var(--text-dark)]">Secure Transaction</p>
                      <p className="text-sm text-[var(--text-secondary)]">
                        Your data is encrypted and processed via PCI-complaint servers. We never
                        store your full card details.
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-[var(--text-secondary)]">Please select a plan first.</p>
                </div>
              )}

              <div className="mt-8 pt-8 border-t border-[var(--border-color)]">
                <p className="text-sm text-[var(--text-secondary)] mb-2 font-semibold uppercase">
                  NEED HELP?
                </p>
                <Link href="#" className="text-[var(--primary-dark)] hover:underline font-semibold">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="flex flex-col">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Stripe Badge */}
              <div className="flex items-center justify-between bg-[var(--bg-light-gray)] rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  <span className="text-sm font-semibold text-[var(--text-secondary)]">
                    Secure By Stripe
                  </span>
                </div>
                <div className="px-3 py-1 bg-[#635BFF] text-white text-xs font-bold rounded flex items-center gap-1">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.476 2.632h3.7v3.07h-3.7v3.07h3.7v3.07h-3.7v3.07h3.7v3.07h-3.7v2.778h-3.106V2.632h3.106v0zm-6.848 0H3.522v3.07h3.106v14.958h3.106V5.702h3.7V2.632z" />
                  </svg>
                  stripe
                </div>
              </div>

              {/* Cardholder Name */}
              <div>
                <label className="block text-sm font-bold text-[var(--text-dark)] mb-2 uppercase">
                  Cardholder Name
                </label>
                <Input
                  type="text"
                  name="cardholderName"
                  value={formData.cardholderName}
                  onChange={handleInputChange}
                  placeholder="MALIA PALMA"
                  className="w-full"
                  required
                />
              </div>

              {/* Card Number */}
              <div>
                <label className="block text-sm font-bold text-[var(--text-dark)] mb-2 uppercase">
                  Card Number
                </label>
                <div className="relative">
                  <Input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="XXXX XXXX 0000 0000"
                    maxLength="19"
                    className="w-full"
                    required
                  />
                  <svg
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-8 h-5"
                    viewBox="0 0 32 20"
                    fill="none"
                  >
                    <rect width="32" height="20" rx="2" fill="#F5F5F5" stroke="#D0D0D0" />
                    <circle cx="24" cy="10" r="3" fill="#FF5F00" />
                    <circle cx="20" cy="10" r="3" fill="#EB001B" />
                  </svg>
                </div>
              </div>

              {/* Expiry Date and CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[var(--text-dark)] mb-2 uppercase">
                    Expiry Date
                  </label>
                  <Input
                    type="text"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleExpiryDateChange}
                    placeholder="MM / YY"
                    maxLength="5"
                    className="w-full"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[var(--text-dark)] mb-2 uppercase">
                    CCV
                  </label>
                  <Input
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleCVVChange}
                    placeholder="000"
                    maxLength="4"
                    className="w-full"
                    required
                  />
                </div>
              </div>

              {/* Save Card Checkbox */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="saveCard"
                  checked={formData.saveCard}
                  onChange={handleInputChange}
                  className="w-5 h-5 rounded border border-[var(--border-color)] mt-0.5 cursor-pointer"
                />
                <div>
                  <p className="font-bold text-[var(--text-dark)]">
                    Save this payment method for future billing
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Securely store this card for automatic subscription renewals
                  </p>
                </div>
              </label>

              {/* Submit Button */}
              <Button type="submit" className="w-full bg-[var(--primary-dark)] text-white py-3">
                Complete Secure Payment
              </Button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
