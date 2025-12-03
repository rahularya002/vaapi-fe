"use client";

import { useEffect } from "react";
import { toast } from "sonner";

type Status = "success" | "cancel";

export function PaymentStatusToast({ status }: { status: Status }) {
  useEffect(() => {
    if (status === "success") {
      toast.success("Payment successful", {
        description: "Credits have been added to your account.",
      });
    } else if (status === "cancel") {
      toast.info("Payment cancelled", {
        description: "No charges were made. You can try again anytime.",
      });
    }
  }, [status]);

  return null;
}

