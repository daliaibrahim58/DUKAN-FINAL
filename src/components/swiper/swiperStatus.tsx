"use client";

import { useLocale } from "next-intl";

type CurrentStatusProps = {
  currentStatus: string;
};

const OrderStatus = ({ currentStatus }: CurrentStatusProps) => {
  const locale = useLocale();
  const isRTL = locale === "ar";

  const steps = [
    { id: 1, key: "pending", label: isRTL ? "قيد الانتظار" : "Pending" },
    { id: 2, key: "inProgress", label: isRTL ? "قيد التنفيذ" : "In Progress" },
    { id: 3, key: "shipped", label: isRTL ? "تم الشحن" : "Shipped" },
    { id: 4, key: "delivered", label: isRTL ? "تم التسليم" : "Delivered" },
  ];

  const currentIndex = steps.findIndex((s) => s.key === currentStatus);

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="flex items-center justify-between w-full max-w-5xl mx-auto mt-10"
    >
      {steps.map((step, index) => (
        <div
          key={step.id}
          className="relative flex flex-col items-center flex-1"
        >
          {/* Connecting Line */}
          {index < steps.length - 1 && (
            <div
              className={`absolute h-[2px] -z-0
                ${index < currentIndex ? "bg-green-500" : "bg-gray-300"}`}
              style={{
                width: "100%",
                top: "20px",
                insetInlineStart: "50%",
              }}
            />
          )}

          {/* Circle */}
          <div
            className={`w-10 h-10 flex items-center justify-center rounded-full z-10 font-bold transition-colors duration-300
              ${
                index <= currentIndex
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
          >
            {index + 1}
          </div>

          {/* Label */}
          <span
            className={`mt-2 text-sm font-medium ${
              index <= currentIndex ? "text-green-600" : "text-gray-400"
            }`}
          >
            {step.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default OrderStatus;
