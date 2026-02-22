"use client";

import React, { useState } from "react";
import { useLocale } from "next-intl";
import { useAppSelector } from "@/redux/app/hooks";
import { useGetUserOrderQuery } from "@/redux/features/order/orderApi";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Package,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  Eye,
  Calendar,
  MapPin,
  CreditCard,
  ShoppingBag,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import OrderStatus from "../swiper/swiperStatus";

const OrdersClient = () => {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const { user } = useAppSelector((state) => state.auth);

  const userId =
    user?._id || (typeof user === "string" ? JSON.parse(user)?._id : null);

  const {
    data: ordersData,
    isLoading,
    error,
  } = useGetUserOrderQuery(userId || "", {
    skip: !userId,
  });

  const orders = ordersData?.data?.orders || [];
  const [activeTab, setActiveTab] = useState("all");

  const formattedDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(locale, options).format(date);
  };

  const getFilteredOrders = () => {
    if (activeTab === "all") return orders;
    return orders.filter((order) => order.status === activeTab);
  };

  const getStatusInfo = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return {
          icon: Clock,
          color: "bg-yellow-100 text-yellow-800",
          label: isRTL ? "قيد الانتظار" : "Pending",
        };
      case "processing":
        return {
          icon: Package,
          color: "bg-blue-100 text-blue-800",
          label: isRTL ? "قيد المعالجة" : "Processing",
        };
      case "shipped":
        return {
          icon: Truck,
          color: "bg-purple-100 text-purple-800",
          label: isRTL ? "تم الشحن" : "Shipped",
        };
      case "delivered":
        return {
          icon: CheckCircle,
          color: "bg-green-100 text-green-800",
          label: isRTL ? "تم التوصيل" : "Delivered",
        };
      case "cancelled":
        return {
          icon: XCircle,
          color: "bg-red-100 text-red-800",
          label: isRTL ? "ملغي" : "Cancelled",
        };
      default:
        return {
          icon: AlertCircle,
          color: "bg-gray-100 text-gray-800",
          label: status,
        };
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center overflow-x-hidden">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">
            {isRTL ? "جاري تحميل الطلبات..." : "Loading orders..."}
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 overflow-x-hidden">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {isRTL ? "خطأ في تحميل الطلبات" : "Error Loading Orders"}
            </h2>
            <p className="text-gray-600 mb-6">
              {isRTL
                ? "حدث خطأ أثناء تحميل طلباتك. يرجى المحاولة مرة أخرى."
                : "An error occurred while loading your orders. Please try again."}
            </p>
            <Button
              onClick={() => window.location.reload()}
              className="bg-blue-950 hover:bg-blue-800"
            >
              {isRTL ? "إعادة المحاولة" : "Try Again"}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 overflow-x-hidden">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {isRTL ? "تسجيل الدخول مطلوب" : "Sign In Required"}
            </h2>
            <p className="text-gray-600 mb-6">
              {isRTL
                ? "يرجى تسجيل الدخول لعرض طلباتك"
                : "Please sign in to view your orders"}
            </p>
            <Link href="/login">
              <Button className="bg-blue-950 hover:bg-blue-800">
                {isRTL ? "تسجيل الدخول" : "Sign In"}
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 overflow-x-hidden">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {isRTL ? "لا توجد طلبات" : "No Orders Yet"}
            </h2>
            <p className="text-gray-600 mb-6">
              {isRTL
                ? "لم تقم بأي طلب بعد. ابدأ التسوق الآن!"
                : "You haven't placed any orders yet. Start shopping now!"}
            </p>
            <Link href="/products">
              <Button className="bg-blue-950 hover:bg-blue-800">
                {isRTL ? "تصفح المنتجات" : "Browse Products"}
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            className="text-3xl font-bold text-gray-900 mb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {isRTL ? "طلباتي" : "My Orders"}
          </motion.h1>
          <motion.p
            className="text-gray-600"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {isRTL
              ? `لديك ${orders.length} طلب`
              : `You have ${orders.length} order${
                  orders.length !== 1 ? "s" : ""
                }`}
          </motion.p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList
            className="
      grid grid-cols-5
      bg-white shadow-sm
      px-1 py-1
      rounded-md
    "
          >
            <TabsTrigger value="all" className="text-xs md:text-sm">
              {isRTL ? "الكل" : "All"} ({orders.length})
            </TabsTrigger>

            <TabsTrigger value="pending" className="text-xs md:text-sm">
              {isRTL ? "قيد الانتظار" : "Pending"}
            </TabsTrigger>

            <TabsTrigger value="processing" className="text-xs md:text-sm">
              {isRTL ? "قيد المعالجة" : "Processing"}
            </TabsTrigger>

            <TabsTrigger value="shipped" className="text-xs md:text-sm">
              {isRTL ? "تم الشحن" : "Shipped"}
            </TabsTrigger>

            <TabsTrigger value="delivered" className="text-xs md:text-sm">
              {isRTL ? "تم التوصيل" : "Delivered"}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Orders Grid */}
        <div className="space-y-6">
          <motion.div
            className="grid gap-6 grid-cols-1 "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {getFilteredOrders().map((order, index) => {
              const statusInfo = getStatusInfo(order.status);
              const StatusIcon = statusInfo.icon;

              return (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="w-full"
                >
                  <Card className="w-full shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="pb-4 flex flex-col mb-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <Badge className={statusInfo.color}>
                            <StatusIcon className="w-4 h-4 mr-2" />
                            {statusInfo.label}
                          </Badge>
                          <span className="text-sm text-gray-500">
                            {isRTL ? "رقم الطلب:" : "Order #"}:{" "}
                            {order.referenceNumber}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-4 h-4" />
                          {isRTL ? "تاريخ الطلب" : "Order Date"}{" "}
                          {formattedDate(order.createdAt)}
                        </div>
                      </div>
                      <OrderStatus currentStatus={order.status} />
                    </CardHeader>

                    <CardContent>
                      {/* Order Items */}
                      <div className="space-y-4 mb-6">
                        {order.items.map((item, itemIndex) => (
                          <div
                            key={itemIndex}
                            className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                              {item.image ? (
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  width={64}
                                  height={64}
                                  className="object-cover w-full h-full"
                                />
                              ) : (
                                <Package className="w-8 h-8 text-gray-400" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-gray-900 truncate">
                                {item.name}
                              </h4>
                              <p className="text-sm text-gray-500">
                                {isRTL ? "الكمية:" : "Qty:"} {item.quantity}
                              </p>
                              {item.sku && (
                                <p className="text-xs text-gray-400">
                                  {isRTL ? "SKU:" : "SKU:"} {item.sku}
                                  {item.variantId &&
                                    item.variantId.trim() !== "" && (
                                      <>
                                        {" "}
                                        • {isRTL ? "المتغير:" : "Variant:"}{" "}
                                        {item.variantId}
                                      </>
                                    )}
                                </p>
                              )}
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="font-semibold text-gray-900">
                                EGP {(item.price * item.quantity).toFixed(2)}
                              </p>
                              <p className="text-sm text-gray-500">
                                EGP {item.price.toFixed(2)}{" "}
                                {isRTL ? "لكل قطعة" : "each"}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Order Details */}
                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        {/* Shipping Info */}
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {isRTL ? "معلومات الشحن" : "Shipping Information"}
                          </h4>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p>
                              {order.customer_firstName}{" "}
                              {order.customer_lastName}
                            </p>
                            {order.shipping_address && (
                              <p>{order.shipping_address}</p>
                            )}
                            <p>
                              {typeof order.shipping_city === "string"
                                ? order.shipping_city
                                : order.shipping_city?.name || ""}
                              {order.shipping_zone &&
                                `, ${order.shipping_zone.name}`}
                              {order.shipping_district &&
                                `, ${order.shipping_district.name}`}
                            </p>
                            {order.customer_phone && (
                              <p>{order.customer_phone}</p>
                            )}
                            {order.shipping_cost !== undefined && (
                              <p>
                                {isRTL ? "تكلفة الشحن:" : "Shipping Cost:"} EGP{" "}
                                {order.shipping_cost.toFixed(2)}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Payment Info */}
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                            <CreditCard className="w-4 h-4" />
                            {isRTL ? "معلومات الدفع" : "Payment Information"}
                          </h4>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p>
                              {isRTL ? "طريقة الدفع:" : "Payment Method:"}{" "}
                              {order.paymentMethod === "card"
                                ? isRTL
                                  ? "بطاقه"
                                  : "Card"
                                : isRTL
                                  ? "الدفع عند الاستلام"
                                  : "Cash on Delivery"}
                            </p>
                            <p>
                              {isRTL ? "حالة الدفع:" : "Payment Status:"}
                              <Badge
                                variant={
                                  order.paymentStatus === "paid" || order.isPaid
                                    ? "default"
                                    : "secondary"
                                }
                                className="ml-2"
                              >
                                {order.paymentStatus === "paid" || order.isPaid
                                  ? isRTL
                                    ? "مدفوع"
                                    : "Paid"
                                  : isRTL
                                    ? "غير مدفوع"
                                    : "Unpaid"}
                              </Badge>
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Order Summary */}
                      <div className="border-t pt-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">
                                {isRTL ? "المجموع الفرعي:" : "Subtotal:"}
                              </span>
                              <span className="font-medium">
                                EGP {order.subtotal.toFixed(2)}
                              </span>
                            </div>
                            {order.discount > 0 && (
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">
                                  {isRTL ? "الخصم:" : "Discount:"}
                                </span>
                                <span className="font-medium text-green-600">
                                  -EGP {order.discount.toFixed(2)}
                                </span>
                              </div>
                            )}
                            {order.shipping_cost !== undefined &&
                              order.shipping_cost > 0 && (
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">
                                    {isRTL ? "الشحن:" : "Shipping:"}
                                  </span>
                                  <span className="font-medium">
                                    EGP {order.shipping_cost.toFixed(2)}
                                  </span>
                                </div>
                              )}
                            <div className="flex justify-between text-lg font-bold text-blue-950">
                              <span>{isRTL ? "الإجمالي:" : "Total:"}</span>
                              <span>EGP {order.total.toFixed(2)}</span>
                            </div>
                          </div>

                          <div className="flex gap-2 flex-wrap">
                            {order.status === "delivered" && (
                              <Button variant="outline" size="sm">
                                {isRTL ? "إعادة الطلب" : "Reorder"}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default OrdersClient;
