"use client";

import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { usdToCredits, creditsToMinutes, applyBonusCredits } from "@/lib/billing";

type Selection = {
  amount: number;
  bonusCredits?: number;
};

type PricingCheckoutCardProps = {
  selection?: Selection | null;
};

type PaymentMethod = "stripe" | "razorpay";

export function PricingCheckoutCard({ selection }: PricingCheckoutCardProps = {}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [amount, setAmount] = useState(selection?.amount ?? 100);
  const [bonusCredits, setBonusCredits] = useState(selection?.bonusCredits ?? 0);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("stripe");

  useEffect(() => {
    if (selection?.amount) {
      setAmount(selection.amount);
      setBonusCredits(selection.bonusCredits ?? 0);
    }
  }, [selection?.amount, selection?.bonusCredits]);

  const stats = useMemo(() => {
    const baseCredits = usdToCredits(amount);
    const totalCredits = applyBonusCredits(baseCredits, bonusCredits);
    const totalMinutes = creditsToMinutes(totalCredits);
    const bonusLabel = bonusCredits > 0 ? `+${bonusCredits} bonus credits` : "No bonus applied";
    return {
      baseCredits,
      totalCredits,
      totalMinutes,
      bonusLabel,
    };
  }, [amount, bonusCredits]);

  const handleCheckout = async () => {
    if (status !== "authenticated" || !session?.user?.email) {
      toast.error("Sign in required", {
        description: "Create an account or sign in to purchase credits.",
      });
      router.push("/login?callbackUrl=/pricing");
      return;
    }

    setIsLoading(true);
    try {
      if (paymentMethod === "stripe") {
        const response = await fetch("/api/stripe/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount, bonusCredits }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data?.error || "Unable to start checkout");
        }

        if (data?.url) {
          window.location.href = data.url;
        } else {
          throw new Error("Checkout URL missing");
        }
      } else if (paymentMethod === "razorpay") {
        // Create Razorpay order
        const response = await fetch("/api/razorpay/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount, bonusCredits }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data?.error || "Unable to create order");
        }

        // Load Razorpay script dynamically
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => {
          const options = {
            key: data.key,
            amount: data.amount,
            currency: data.currency,
            name: "Voixly",
            description: "Call Credits Purchase",
            order_id: data.orderId,
            handler: async function (response: any) {
              // Payment successful - credits will be added via webhook
              toast.success("Payment successful!", {
                description: "Your credits are being processed.",
              });
              router.push(`/payment/success?payment_id=${response.razorpay_payment_id}&order_id=${response.razorpay_order_id}`);
            },
            prefill: {
              email: session.user.email,
            },
            theme: {
              color: "#000000",
            },
          };

          const razorpay = new (window as any).Razorpay(options);
          razorpay.open();
          setIsLoading(false);
        };
        script.onerror = () => {
          setIsLoading(false);
          toast.error("Failed to load payment gateway", {
            description: "Please try again later.",
          });
        };
        document.body.appendChild(script);
        return;
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      toast.error("Checkout failed", {
        description: error?.message || "Please try again later.",
      });
      setIsLoading(false);
    }
  };

  const presetAmounts = [25, 50, 100, 250, 500];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white/80 backdrop-blur">
        <p className="text-sm uppercase tracking-wide text-white/50">Top up amount</p>
        <div className="mt-3 flex flex-wrap items-baseline gap-4">
          <Label htmlFor="topUpAmount" className="text-lg font-semibold text-white">
            $
          </Label>
          <Input
            id="topUpAmount"
            type="number"
            min={10}
            step={5}
            value={amount}
            onChange={(event) => {
              const value = Math.max(10, Number(event.target.value) || 10);
              setAmount(value);
              setBonusCredits(selection ? selection.bonusCredits ?? 0 : 0);
            }}
            className="max-w-[140px] border-white/20 bg-white/5 text-white focus-visible:ring-white/40"
          />
          <div className="flex flex-wrap gap-2 text-sm">
            {presetAmounts.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setAmount(value);
                  setBonusCredits(0);
                }}
                className={`rounded-full border px-3 py-1 text-xs uppercase tracking-wide transition hover:border-white/60 ${
                  amount === value ? "border-white bg-white/10 text-white" : "border-white/20 text-white/70"
                }`}
              >
                ${value}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs text-white/60">
          Minimum purchase $10. Credits convert to minutes automatically at ${" "}
          {stats.totalCredits > 0 ? (amount / stats.totalMinutes).toFixed(2) : "0.20"}/min.
        </p>
      </div>

      <div className="grid gap-4 text-left sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          <p className="text-sm text-white/70">Credits added</p>
          <p className="mt-1 text-2xl font-semibold text-white">{stats.totalCredits.toFixed(0)}</p>
          <p className="text-xs text-white/60">{stats.bonusLabel}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          <p className="text-sm text-white/70">Minutes unlocked</p>
          <p className="mt-1 text-2xl font-semibold text-white">{stats.totalMinutes.toFixed(0)} min</p>
          <p className="text-xs text-white/60">${amount.toFixed(2)} total · $0.20/min</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          <p className="text-sm text-white/70">Your rate</p>
          <p className="mt-1 text-2xl font-semibold text-white">
            ${stats.totalCredits > 0 ? (amount / stats.totalCredits).toFixed(2) : "—"}/credit
          </p>
          <p className="text-xs text-white/60">Bonuses reduce effective cost</p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white/80 backdrop-blur">
        <p className="text-sm uppercase tracking-wide text-white/50 mb-3">Payment Method</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPaymentMethod("stripe")}
            className={`flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition ${
              paymentMethod === "stripe"
                ? "border-white bg-white/10 text-white"
                : "border-white/20 text-white/70 hover:border-white/40"
            }`}
          >
            Stripe
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod("razorpay")}
            className={`flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition ${
              paymentMethod === "razorpay"
                ? "border-white bg-white/10 text-white"
                : "border-white/20 text-white/70 hover:border-white/40"
            }`}
          >
            Razorpay
          </button>
        </div>
        <p className="mt-2 text-xs text-white/60">
          {paymentMethod === "stripe" ? "International payments via Stripe" : "Indian payments via Razorpay"}
        </p>
      </div>

      <Button
        size="lg"
        className="w-full bg-white text-black hover:bg-white/90"
        onClick={handleCheckout}
        disabled={isLoading}
      >
        {isLoading ? "Processing..." : `Buy Credits with ${paymentMethod === "stripe" ? "Stripe" : "Razorpay"}`}
      </Button>
    </div>
  );
}

