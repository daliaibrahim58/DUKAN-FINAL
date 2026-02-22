"use client";

import React, { useState, useEffect } from "react";
import { useAppSelector, useAppDispatch } from "@/redux/app/hooks";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  CreditCard,
  Truck,
  Shield,
  ArrowLeft,
  ShoppingBag,
} from "lucide-react";
import { Link, useRouter } from "@/i18n/routing";
import { toast } from "sonner";
import Image from "next/image";
import { clearCart } from "@/redux/features/cart/cartSlice";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { orderSchema, Order } from "@/schemas/order";
import TextFormEle from "@/components/form/text-form-element";
import TextAreaFormEle from "@/components/form/textarea-form";
import { Form } from "@/components/ui/form";
import { useCreateOrderMutation } from "@/redux/features/order/orderApi";
import CartItemWithDiscount from "./cartItemWithDiscount";
import {
  useGetBostaCitiesQuery,
  useGetBostaZonesQuery,
  useGetBostaDistrictsQuery,
  useCalculateShippingFeesMutation,
} from "@/redux/features/bostaApi";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CheckoutClient = () => {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);
  const { items: cartItems } = useAppSelector((state) => state.cart); // Removed totalPrice as it's recalculated below

  const [createOrder, { isLoading: isProcessing }] = useCreateOrderMutation();
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [selectedCityId, setSelectedCityId] = useState<string>("");
  const [selectedZoneId, setSelectedZoneId] = useState<string>("");
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>("");

  // Bosta API queries
  const { data: citiesData, isLoading: isLoadingCities } = useGetBostaCitiesQuery();
  const { data: zonesData, isLoading: isLoadingZones } = useGetBostaZonesQuery(
    selectedCityId,
    { skip: !selectedCityId }
  );
  const { data: districtsData, isLoading: isLoadingDistricts } = useGetBostaDistrictsQuery(
    selectedCityId,
    { skip: !selectedCityId }
  );
  const [calculateShipping, { isLoading: isCalculatingShipping }] =
    useCalculateShippingFeesMutation();

  const cities = citiesData?.data?.cities || citiesData?.data?.list || [];
  const zones = zonesData?.data?.zones || [];
  const allDistricts = districtsData?.data?.districts || districtsData?.data?.list || [];
  // Filter districts by selected zone if zone is selected
  const districts = selectedZoneId
    ? allDistricts.filter((d) => d.zoneId === selectedZoneId)
    : allDistricts;

  const form = useForm<Order>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      items: [],
      status: "pending",
      subtotal: 0,
      discount: 0,
      total: 0,
      isPaid: false,
      customer_email: user?.email ?? "",
      customer_firstName: user?.firstName ?? "",
      customer_lastName: user?.lastName ?? "",
      customer_phone: "",
      shipping_address: "",
      shipping_city: { _id: "", name: "" },
      shipping_zone: undefined,
      shipping_district: undefined,
      shipping_cost: 0,
      paymentMethod: "cod",
      notes: "",
    },
  });

  const paymentMethod = form.watch("paymentMethod");
  const shippingCity = form.watch("shipping_city");
  const shippingZone = form.watch("shipping_zone");
  const shippingDistrict = form.watch("shipping_district");

  // Calculate subtotal and total safely
  const subtotal = Math.max(
    cartItems.reduce(
      (acc, item) => acc + (item.finalPrice || 0) * item.quantity,
      0
    ),
    0
  );

  const [shippingCost, setShippingCost] = useState(0);
  const total = Math.max(subtotal + shippingCost, 0); // Final total for display and submission

  // Calculate shipping fees when city changes (zone and district are sent but don't trigger recalculation)
  useEffect(() => {
    const calculateShippingFees = async () => {
      if (!shippingCity?._id || cartItems.length === 0) {
        setShippingCost(0);
        form.setValue("shipping_cost", 0);
        return;
      }

      try {
        // Construct order payload for shipping calculation (same as create order)
        // Include city, zone, and district in the payload, but only recalculate when city changes
        const orderPayload: Order = {
          items: form.getValues("items").map((item) => ({
            productId: item.productId,
            variantId: item.variantId || null,
            sku: item.sku,
            name: item.name,
            image: item.image,
            productType: item.productType,
            quantity: Number(item.quantity),
            price: Number(item.price),
            comparePrice: item.comparePrice ? Number(item.comparePrice) : null,
            appliedOffer: item.appliedOffer || null,
          })),
          status: "pending",
          subtotal: Number(form.getValues("subtotal")),
          discount: Number(form.getValues("discount")),
          total: Number(form.getValues("subtotal")), // Use subtotal for calculation, shipping will be added
          isPaid: false,
          customer_email: form.getValues("customer_email") || user?.email || "",
          customer_firstName: form.getValues("customer_firstName") || user?.firstName || "",
          customer_lastName: form.getValues("customer_lastName") || user?.lastName || "",
          customer_phone: form.getValues("customer_phone") || "",
          shipping_address: form.getValues("shipping_address") || "",
          shipping_city: (() => {
            const cityObj = cities.find((c) => c._id === shippingCity._id);
            return {
              _id: shippingCity._id,
              name: cityObj?.name || shippingCity.name, // Always use English name
            };
          })(),
          shipping_zone: shippingZone
            ? (() => {
                const zoneObj = zones.find((z) => z._id === shippingZone._id);
                return {
                  _id: shippingZone._id,
                  name: zoneObj?.name || shippingZone.name, // Always use English name
                };
              })()
            : undefined,
          shipping_district: shippingDistrict
            ? (() => {
                const districtObj = allDistricts.find((d) => d.districtId === shippingDistrict._id);
                return {
                  _id: shippingDistrict._id,
                  name: districtObj?.districtName || shippingDistrict.name, // Always use English name
                };
              })()
            : undefined,
          shipping_cost: 0, // Will be calculated
          paymentMethod: form.getValues("paymentMethod") === "card" ? "card" : "cod",
          notes: form.getValues("notes") || "",
        };

        const result = await calculateShipping(orderPayload).unwrap();

        const cost = result?.data?.priceAfterVat || 0;
        setShippingCost(cost);
        form.setValue("shipping_cost", cost);
      } catch (error) {
        console.error("Error calculating shipping:", error);
        setShippingCost(0);
        form.setValue("shipping_cost", 0);
      }
    };

    calculateShippingFees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shippingCity?._id, paymentMethod, cartItems, form, user]);

  // Sync form values
  useEffect(() => {
    form.setValue(
      "items",
      cartItems.map((item) => ({
        productId: item.productId,
        variantId: item.variantId || undefined,
        sku: item.sku || "",
        name: !item.name
          ? "Product"
          : typeof item.name === "string"
          ? item.name
          : isRTL
          ? item.name?.ar || item.name?.en || "Product"
          : item.name?.en || item.name?.ar || "Product",
        image: typeof item.image === "string" ? item.image : item.image.url,
        productType: item.productType ?? "Normal",
        quantity: item.quantity,
        price: item.finalPrice || 0,
        comparePrice: item.comparePrice || 0,
        appliedOffer: item.appliedOffer
          ? {
              id: item.appliedOffer.id,
              name:
                typeof item.appliedOffer.name === "string"
                  ? item.appliedOffer.name
                  : isRTL
                  ? item.appliedOffer.name.ar || item.appliedOffer.name.en
                  : item.appliedOffer.name.en || item.appliedOffer.name.ar,
            }
          : undefined,
      }))
    );
    form.setValue("subtotal", subtotal);
    form.setValue("total", total);
    form.setValue("discount", 0);
    form.setValue("isPaid", false);
  }, [cartItems, subtotal, total, form, user, isRTL]);

  const handleCheckout = async (data: Order) => {
    if (cartItems.length === 0) {
      toast.error(isRTL ? "السلة فارغة" : "Cart is empty");
      return;
    }

    if (!data.shipping_city?._id) {
      toast.error(isRTL ? "يرجى اختيار المدينة" : "Please select a city");
      return;
    }

    const orderData = {
      items: form.getValues("items").map((item) => ({
        productId: item.productId,
        variantId: item.variantId || null,
        sku: item.sku,
        name: item.name,
        image: item.image,
        productType: item.productType,
        quantity: Number(item.quantity),
        price: Number(item.price),
        comparePrice: item.comparePrice ? Number(item.comparePrice) : null,
        appliedOffer: item.appliedOffer || null,
      })),
      status: "pending",
      subtotal: Number(form.getValues("subtotal")),
      discount: Number(form.getValues("discount")),
      total: Number(form.getValues("total")),
      isPaid: false,
      customer_email: data.customer_email,
      customer_firstName: data.customer_firstName,
      customer_lastName: data.customer_lastName,
      customer_phone: data.customer_phone,
      shipping_address: data.shipping_address,
      shipping_city: (() => {
        const cityObj = cities.find((c) => c._id === data.shipping_city._id);
        return {
          _id: data.shipping_city._id,
          name: cityObj?.name || data.shipping_city.name, // Always use English name
        };
      })(),
      shipping_zone: data.shipping_zone
        ? (() => {
            const zoneObj = zones.find((z) => z._id === data.shipping_zone?._id);
            return {
              _id: data.shipping_zone._id,
              name: zoneObj?.name || data.shipping_zone.name, // Always use English name
            };
          })()
        : undefined,
      shipping_district: data.shipping_district
        ? (() => {
            const districtObj = allDistricts.find((d) => d.districtId === data.shipping_district?._id);
            return {
              _id: data.shipping_district._id,
              name: districtObj?.districtName || data.shipping_district.name, // Always use English name
            };
          })()
        : undefined,
      shipping_cost: Number(shippingCost),
      paymentMethod: data.paymentMethod === "card" ? "card" : "cod",
      notes: data.notes || "",
      userId: user?._id ?? null,
    };

    console.log("Final order data:", orderData);

    try {
      const res = await createOrder(orderData).unwrap();
      if (!res.status) throw new Error(res.message || "Error creating order");
      console.log(res);

      if (data.paymentMethod === "card" && res.data?.payment?.payment_url) {
        window.location.href = res.data.payment.payment_url;
        dispatch(clearCart());
        return;
      }

      dispatch(clearCart());
      setOrderSuccess(true);
      setTimeout(() => {
        router.push("./orders");
      }, 1500);
    } catch (error: any) {
      toast.error(error?.message || (isRTL ? "حدث خطأ" : "Error"));
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold text-green-700 mb-2">
            {isRTL
              ? "تم تقديم طلبك بنجاح!"
              : "Your order was placed successfully!"}
          </h1>
          <p className="text-gray-600 mb-6">
            {isRTL
              ? "شكرًا لتسوقك معنا. يمكنك العودة إلى صفحة المنتجات."
              : "Thanks for shopping with us. You can go back to products."}
          </p>
          <Link
            href="/products"
            className="inline-flex items-center text-black hover:text-gray-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {isRTL ? "العودة إلى المنتجات" : "Back to Products"}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleCheckout, (errors) =>
                  console.log("Validation errors:", errors)
                )}
                className="space-y-6"
              >
                {/* Address & Shipping */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      {isRTL ? "بيانات الشحن" : "Shipping Details"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <TextFormEle
                        form={form}
                        name="customer_firstName"
                        label={isRTL ? "الاسم الأول" : "First Name"}
                        placeholder={isRTL ? "الاسم الأول" : "First Name"}
                      />
                      <TextFormEle
                        form={form}
                        name="customer_lastName"
                        label={isRTL ? "اسم العائلة" : "Last Name"}
                        placeholder={isRTL ? "اسم العائلة" : "Last Name"}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <TextFormEle
                        form={form}
                        name="customer_email"
                        label={isRTL ? "البريد الإلكتروني" : "Email"}
                        placeholder="example@email.com"
                      />
                      <TextFormEle
                        form={form}
                        name="customer_phone"
                        label={isRTL ? "رقم الهاتف" : "Phone"}
                        placeholder={
                          isRTL ? "+20 10 123 4567" : "+20 10 123 4567"
                        }
                      />
                    </div>
                    <TextFormEle
                      form={form}
                      name="shipping_address"
                      label={isRTL ? "العنوان" : "Address"}
                      placeholder={isRTL ? "العنوان بالتفصيل" : "Full address"}
                    />
                    
                    {/* City Select */}
                    <div className="space-y-2">
                      <Label htmlFor="shipping_city">
                        {isRTL ? "المدينة" : "City"}
                      </Label>
                      <Select
                        value={shippingCity?._id || ""}
                        onValueChange={(value) => {
                          const selectedCity = cities.find((c) => c._id === value);
                          if (selectedCity) {
                            // Always store English name in form for backend
                            form.setValue("shipping_city", {
                              _id: selectedCity._id,
                              name: selectedCity.name, // Always English for backend
                            });
                            setSelectedCityId(selectedCity._id);
                            // Reset zone and district when city changes
                            form.setValue("shipping_zone", undefined);
                            form.setValue("shipping_district", undefined);
                            setSelectedZoneId("");
                            setSelectedDistrictId("");
                          }
                        }}
                        disabled={isLoadingCities}
                      >
                        <SelectTrigger id="shipping_city">
                          <SelectValue
                            placeholder={
                              isLoadingCities
                                ? isRTL
                                  ? "جاري التحميل..."
                                  : "Loading..."
                                : isRTL
                                ? "اختر المدينة"
                                : "Select City"
                            }
                          >
                            {shippingCity?._id && (
                              <span>
                                {isRTL
                                  ? cities.find((c) => c._id === shippingCity._id)?.nameAr
                                  : shippingCity.name}
                              </span>
                            )}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {cities.map((city) => (
                            <SelectItem key={city._id} value={city._id}>
                              {isRTL ? city.nameAr : city.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Zone Select */}
                    {selectedCityId && (
                      <div className="space-y-2">
                        <Label htmlFor="shipping_zone">
                          {isRTL ? "المنطقة" : "Zone"}
                        </Label>
                        <Select
                          value={shippingZone?._id || ""}
                          onValueChange={(value) => {
                            const selectedZone = zones.find((z) => z._id === value);
                            if (selectedZone) {
                              // Always store English name in form for backend
                              form.setValue("shipping_zone", {
                                _id: selectedZone._id,
                                name: selectedZone.name, // Always English for backend
                              });
                              setSelectedZoneId(selectedZone._id);
                              // Reset district when zone changes
                              form.setValue("shipping_district", undefined);
                              setSelectedDistrictId("");
                            }
                          }}
                          disabled={isLoadingZones}
                        >
                          <SelectTrigger id="shipping_zone">
                            <SelectValue
                              placeholder={
                                isLoadingZones
                                  ? isRTL
                                    ? "جاري التحميل..."
                                    : "Loading..."
                                  : isRTL
                                  ? "اختر المنطقة"
                                  : "Select Zone"
                              }
                            >
                              {shippingZone?._id && (
                                <span>
                                  {isRTL
                                    ? zones.find((z) => z._id === shippingZone._id)?.nameAr
                                    : shippingZone.name}
                                </span>
                              )}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            {zones.map((zone) => (
                              <SelectItem key={zone._id} value={zone._id}>
                                {isRTL ? zone.nameAr : zone.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {/* District Select */}
                    {selectedZoneId && districts.length > 0 && (
                      <div className="space-y-2">
                        <Label htmlFor="shipping_district">
                          {isRTL ? "الحي" : "District"}
                        </Label>
                        <Select
                          value={shippingDistrict?._id || ""}
                          onValueChange={(value) => {
                            const selectedDistrict = districts.find(
                              (d) => d.districtId === value
                            );
                            if (selectedDistrict) {
                              // Always store English name in form for backend
                              form.setValue("shipping_district", {
                                _id: selectedDistrict.districtId,
                                name: selectedDistrict.districtName, // Always English for backend
                              });
                              setSelectedDistrictId(selectedDistrict.districtId);
                            }
                          }}
                          disabled={isLoadingDistricts}
                        >
                          <SelectTrigger id="shipping_district">
                            <SelectValue
                              placeholder={
                                isLoadingDistricts
                                  ? isRTL
                                    ? "جاري التحميل..."
                                    : "Loading..."
                                  : isRTL
                                  ? "اختر الحي"
                                  : "Select District"
                              }
                            >
                              {shippingDistrict?._id && (
                                <span>
                                  {isRTL
                                    ? districts.find((d) => d.districtId === shippingDistrict._id)?.districtOtherName
                                    : shippingDistrict.name}
                                </span>
                              )}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            {districts.map((district) => (
                              <SelectItem key={district.districtId} value={district.districtId}>
                                {isRTL ? district.districtOtherName : district.districtName}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                    <TextAreaFormEle
                      form={form}
                      name="notes"
                      label={isRTL ? "ملاحظات" : "Notes"}
                      placeholder={
                        isRTL
                          ? "ملاحظات خاصة للشحن..."
                          : "Special shipping instructions..."
                      }
                    />
                  </CardContent>
                </Card>

                {/* Payment */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      {isRTL ? "طريقة الدفع" : "Payment Method"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <RadioGroup
                      value={form.watch("paymentMethod")}
                      onValueChange={(val) =>
                        form.setValue("paymentMethod", val as any)
                      }
                    >
                      <div className="flex items-center space-x-3 p-3 border rounded-lg relative ">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex-1 cursor-pointer">
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-green-600" />
                            <div>
                              <div className="font-medium">
                                {isRTL
                                  ? " محفظه أو بطاقة ائتمانية"
                                  : "Credit/Debit Card"}
                              </div>
                              <div className="text-xs text-gray-500 font-normal mt-1">
                                {isRTL
                                  ? "ادفع بواسطة بطاقه ائتمانية"
                                  : "Pay with credit card"}
                              </div>
                            </div>
                          </div>
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 p-3 border rounded-lg">
                        <RadioGroupItem value="cod" id="cod" />
                        <Label htmlFor="cod" className="flex-1 cursor-pointer">
                          <div className="flex items-center gap-2">
                            <Truck className="w-5 h-5 text-green-600" />
                            <div>
                              <div className="font-medium">
                                {isRTL
                                  ? "الدفع عند الاستلام"
                                  : "Cash on Delivery"}
                              </div>
                              <div className="text-xs text-gray-500">
                                {isRTL
                                  ? "ادفع عند استلام الطلب"
                                  : "Pay when you receive your order"}
                              </div>
                            </div>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>

                    {form.watch("paymentMethod") === "card" && (
                      <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-2 text-black">
                          <Shield className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            {isRTL ? "دفع آمن" : "Secure Payment"}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">
                          {isRTL
                            ? "ستتم إعادة توجيهك إلى صفحة دفع آمنة لإدخال بيانات البطاقة"
                            : "You will be redirected to a secure payment page to enter card details"}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Button
                  type="submit"
                  disabled={isProcessing || cartItems.length === 0}
                  className="w-full bg-black hover:bg-gray-800 text-white h-12 text-lg"
                >
                  {isProcessing ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" />
                      {isRTL ? "جاري المعالجة..." : "Processing..."}
                    </div>
                  ) : (
                    <>
                      {paymentMethod === "card"
                        ? isRTL
                          ? "متابعة للدفع"
                          : "Continue to Payment"
                        : isRTL
                        ? "اطلب الآن"
                        : "Place Order"}
                      &nbsp;–&nbsp;EGP {total.toFixed(2)}
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </div>

          {/* Cart summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5" />
                  {isRTL ? "ملخص السلة" : "Order Summary"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {cartItems.length === 0 ? (
                  <div className="text-center text-gray-500">
                    {isRTL ? "لا توجد عناصر في السلة" : "Your cart is empty"}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <CartItemWithDiscount
                        key={item.productId + (item.variantId || "")}
                        item={item}
                        isRTL={isRTL}
                      />
                    ))}

                    <Separator className="my-4" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">
                        {isRTL ? "المجموع" : "Subtotal"}
                      </span>
                      <span className="font-medium">
                        EGP {subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">
                        {isRTL ? "الشحن" : "Shipping"}
                      </span>
                      <span className="font-medium">
                        EGP {shippingCost.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-lg mt-2">
                      <span className="font-semibold">
                        {isRTL ? "الإجمالي" : "Total"}
                      </span>
                      <span className="font-bold">EGP {total.toFixed(2)}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Shipping Cost Display */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  {isRTL ? "تكلفة الشحن" : "Shipping Cost"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Bosta Logo and Note */}
                <div className="flex items-center gap-3 p-3 border rounded-lg bg-gray-50">
                  <div className="flex-shrink-0">
                    <Image
                      src="/bosta 2.svg"
                      alt="Bosta"
                      width={120}
                      height={34}
                      className="h-8 w-auto"
                    />
                  </div>
                  <div className="text-xs text-gray-600">
                    {isRTL
                      ? "الشحن يتم من خلال بوسطة"
                      : "Shipping is provided by Bosta"}
                  </div>
                </div>

                {isCalculatingShipping ? (
                  <div className="flex items-center space-x-3 p-3 border rounded-lg bg-gray-50">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
                    <div className="text-sm text-gray-600">
                      {isRTL ? "جاري حساب تكلفة الشحن..." : "Calculating shipping cost..."}
                    </div>
                  </div>
                ) : shippingCity?._id ? (
                  <div className="flex items-center space-x-3 p-3 border rounded-lg bg-gray-50">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="font-medium">
                        {isRTL ? "تكلفة الشحن" : "Shipping Cost"}: EGP{" "}
                        {shippingCost.toFixed(2)}
                      </div>
                      <div className="text-xs text-gray-500 font-normal mt-1">
                        {isRTL
                          ? "سيتم تحديث التكلفة بناءً على العنوان المحدد"
                          : "Cost will be updated based on selected address"}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 border rounded-lg bg-gray-50 text-sm text-gray-500">
                    {isRTL
                      ? "يرجى اختيار المدينة لحساب تكلفة الشحن"
                      : "Please select a city to calculate shipping cost"}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutClient;
