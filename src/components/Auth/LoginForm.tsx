/* eslint-disable @typescript-eslint/no-unused-vars */
// app/login/page.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight, User, Check } from "lucide-react";
import { useState } from "react";
import {
  useLoginUserMutation,
  useLoginVendorMutation,
} from "@/redux/features/auth/authApi";
import { Link, useRouter } from "@/i18n/routing";
import { loginSchema, LoginSchema } from "@/schemas/login";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import TextFormEle from "@/components/form/text-form-element";
import SelectFormEle from "@/components/form/select-form-element";

interface LoginFormProps {
  onClose?: () => void; // optional
}

export default function LoginForm({ onClose }: LoginFormProps) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const router = useRouter();
  const [loginUser, { isLoading: isUserLoading }] = useLoginUserMutation();
  const [loginVendor, { isLoading: isVendorLoading }] =
    useLoginVendorMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      role: "customer",
    },
  });

  const role = form.watch("role");
  const isLoading = isUserLoading || isVendorLoading;

  // Options for role selection
  const roleOptions = [
    { value: "customer", label: isRTL ? "عميل" : "Customer" },
  ];

  const onSubmit = async (data: LoginSchema) => {
    try {
      const credentials = {
        email: data.email,
        password: data.password,
      };

      if (data.role === "vendor") {
        const { data: vendorData } = await loginVendor(credentials).unwrap();
        router.push(`/vendor/${vendorData?.vendor?._id}/dashboard`);
      } else {
        await loginUser(credentials);
        router.push(`/`);
      }
    } catch (error: any) {
      // Error handling is already done by the baseApi interceptor
      console.error("Login error:", error);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative"
        >
          <Card className="w-full max-w-md text-center shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 400 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-10 h-10 text-green-600" />
              </motion.div>

              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-bold text-gray-900 mb-4"
              >
                {isRTL
                  ? "تم تسجيل الدخول بنجاح! 🎉"
                  : "Successfully logged in! 🎉"}
              </motion.h2>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-gray-600 mb-8"
              >
                {isRTL
                  ? "مرحباً بك مرة أخرى في منصة دكان عبالعزيز"
                  : "Welcome back to دكان عبالعزيز platform"}
              </motion.p>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Button asChild className="w-full bg-black">
                  <Link href="/">
                    {isRTL ? "الذهاب للرئيسية" : "Go to Home"}{" "}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 bg-[rgb(249,130,47)] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {isRTL ? "تسجيل الدخول" : "Welcome Back"}
          </h1>
          <p className="text-gray-600">
            {isRTL
              ? "سجل دخولك لاستكمال تجربتك"
              : "Sign in to continue your shopping experience"}
          </p>
        </motion.div>

        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl">
              {isRTL ? "معلومات تسجيل الدخول" : "Login Information"}
            </CardTitle>
            <CardDescription>
              {isRTL
                ? "أدخل بياناتك للدخول إلى حسابك"
                : "Enter your credentials to access your account"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="space-y-4"
                >
                  <SelectFormEle
                    form={form}
                    name="role"
                    label={isRTL ? "نوع الحساب" : "Account Type"}
                    options={roleOptions}
                    placeholder={
                      isRTL ? "اختر نوع الحساب" : "Select account type"
                    }
                  />

                  <TextFormEle
                    form={form}
                    name="email"
                    label={isRTL ? "البريد الإلكتروني" : "Email Address"}
                    placeholder={
                      isRTL ? "example@example.com" : "your@email.com"
                    }
                    type="email"
                  />

                  <div className="relative">
                    <TextFormEle
                      form={form}
                      name="password"
                      label={isRTL ? "كلمة المرور" : "Password"}
                      placeholder="••••••••"
                      type={showPassword ? "text" : "password"}
                      inputClassName="pr-10"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-2/3 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>

                  <div className="flex justify-end">
                    <Link
                      href="/forgot-password"
                      className="text-sm text-[rgb(249,130,47)] hover:text-[rgb(180,92,3)] underline flex items-center gap-1"
                    >
                      {isRTL ? "نسيت كلمة المرور؟" : "Forgot password?"}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[rgb(249,130,47)] hover:bg-[rgb(180,92,3)] flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "linear",
                        }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        {isRTL ? "تسجيل الدخول" : "Sign In"}
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-6 text-sm text-gray-600"
        >
          {isRTL ? "ليس لديك حساب؟" : "Don't have an account?"}{" "}
          <button
            onClick={() => {
              if (onClose) onClose(); // call only if provided
              router.push("/register"); // always navigate
            }}
            className="font-medium text-[rgb(249,130,47)] hover:text-[rgb(180,92,3)] underline"
          >
            {isRTL ? "إنشاء حساب" : "Sign up"}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
