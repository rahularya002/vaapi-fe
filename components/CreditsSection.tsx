"use client";

import { useState, useEffect, useMemo } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wallet, CreditCard } from "lucide-react";
import { usdToCredits, creditsToMinutes, applyBonusCredits } from "@/lib/billing";

type PaymentMethod = "stripe" | "razorpay";

export function CreditsSection() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [credits, setCredits] = useState<number | null>(null);
  const [isLoadingCredits, setIsLoadingCredits] = useState(true);
  const [amount, setAmount] = useState(100);
  const [bonusCredits, setBonusCredits] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("stripe");

  useEffect(() => {
    loadCredits();
  }, [session]);

  const loadCredits = async () => {
    if (!session?.user?.email) {
      setIsLoadingCredits(false);
      return;
    }

    try {
      const response = await fetch("/api/credits");
      const data = await response.json();
      if (data.success) {
        setCredits(data.credits || 0);
      }
    } catch (error) {
      console.error("Error loading credits:", error);
    } finally {
      setIsLoadingCredits(false);
    }
  };

  const stats = useMemo(() => {
    const baseCredits = usdToCredits(amount);
    const totalCredits = applyBonusCredits(baseCredits, bonusCredits);
    const totalMinutes = creditsToMinutes(totalCredits);
    return {
      baseCredits,
      totalCredits,
      totalMinutes,
    };
  }, [amount, bonusCredits]);

  const handleCheckout = async () => {
    if (status !== "authenticated" || !session?.user?.email) {
      toast.error("Sign in required", {
        description: "Please sign in to purchase credits.",
      });
      router.push("/login?callbackUrl=/dashboard");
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
        const response = await fetch("/api/razorpay/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount, bonusCredits }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data?.error || "Unable to create order");
        }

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
      <div>
        <h2 className="text-2xl font-semibold mb-2">Credits & Billing</h2>
        <p className="text-muted-foreground">
          Purchase credits to power your AI voice calls. Credits never expire.
        </p>
      </div>

      {/* Current Credits */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wallet className="h-5 w-5" />
            <span>Current Balance</span>
          </CardTitle>
          <CardDescription>Your available call credits</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoadingCredits ? (
            <div className="text-sm text-muted-foreground">Loading...</div>
          ) : (
            <div className="space-y-2">
              <div className="text-3xl font-bold">{credits ?? 0}</div>
              <div className="text-sm text-muted-foreground">
                {credits ? `${creditsToMinutes(credits).toFixed(0)} minutes available` : "No credits"}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Purchase Credits */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CreditCard className="h-5 w-5" />
            <span>Purchase Credits</span>
          </CardTitle>
          <CardDescription>Add credits to your account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="topUpAmount">Amount (USD)</Label>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold">$</span>
              <Input
                id="topUpAmount"
                type="number"
                min={10}
                step={5}
                value={amount}
                onChange={(e) => {
                  const value = Math.max(10, Number(e.target.value) || 10);
                  setAmount(value);
                  setBonusCredits(0);
                }}
                className="max-w-[140px]"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {presetAmounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setAmount(value);
                    setBonusCredits(0);
                  }}
                  className={`rounded-full border px-3 py-1 text-xs transition ${
                    amount === value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  ${value}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Minimum purchase $10. Credits convert to minutes at $0.20/min.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Credits</p>
              <p className="text-2xl font-semibold">{stats.totalCredits.toFixed(0)}</p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Minutes</p>
              <p className="text-2xl font-semibold">{stats.totalMinutes.toFixed(0)}</p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Rate</p>
              <p className="text-2xl font-semibold">$0.20/min</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Payment Method</Label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("stripe")}
                className={`flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition ${
                  paymentMethod === "stripe"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/50"
                }`}
              >
                Stripe
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("razorpay")}
                className={`flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition ${
                  paymentMethod === "razorpay"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/50"
                }`}
              >
                Razorpay
              </button>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full"
            onClick={handleCheckout}
            disabled={isLoading}
          >
            {isLoading ? "Processing..." : `Purchase Credits ($${amount})`}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

