"use client";

import { useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import OrdersClient from "../order/OrderClient";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";

function PaymentResult() {
  const searchParams = useSearchParams();
  const isSuccess = searchParams.get("success") === "true";

  const [showOrders, setShowOrders] = useState(false);

  // بعد ثانيتين إخفاء الرسالة وعرض OrdersClient
  useEffect(() => {
    if (!isSuccess) return;
    // if (isSuccess) {
    const timer = setTimeout(() => {
      setShowOrders(true);
    }, 2000); // 2000ms = 2 ثانية
    return () => clearTimeout(timer);
    // }
  }, [isSuccess]);

  if (showOrders) {
    return <OrdersClient />;
  }

  // عرض الرسالة (نجاح أو فشل)
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-6 text-center">
          {isSuccess ? (
            <>
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Payment Successful!
              </h2>
              <p className="text-gray-600 mb-6">
                Your order has been placed successfully.
              </p>
            </>
          ) : (
            <>
              <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Payment Failed
              </h2>
              <p className="text-gray-600 mb-6">
                Please try again or choose a different payment method or contact
                with support.
              </p>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default PaymentResult;
