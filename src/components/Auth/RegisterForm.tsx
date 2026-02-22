'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, User } from 'lucide-react';
import { useState } from 'react';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import TextFormEle from '@/components/form/text-form-element';
import { Link } from '@/i18n/routing';
import { useCreateUserMutation } from '@/redux/features/auth/authApi';

const registerSchema = z
  .object({
    email: z.string().email('البريد الإلكتروني غير صالح'),
    password: z.string().min(8, 'يجب أن تكون كلمة المرور 8 أحرف على الأقل'),
    confirmPassword: z.string(),
    firstName: z.string().min(1, 'الاسم الأول مطلوب'),
    lastName: z.string().min(1, 'اسم العائلة مطلوب'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'كلمتا المرور غير متطابقتين',
    path: ['confirmPassword'],
  });

type RegisterSchema = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const form = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      firstName: '',
      lastName: '',
    },
  });

  const [createUser] = useCreateUserMutation();

  const totalSteps = 2;

  const onSubmit = async (data: RegisterSchema) => {
    setIsLoading(true);
    try {
      await createUser(data);
      setSuccess(true);
    } catch (error) {
      console.error('حدث خطأ أثناء التسجيل:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[rgb(249,130,47)] via-white to-[rgb(249,130,47,0.2)]">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <Card className="w-full max-w-md text-center shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-10 h-10 text-green-600" />
              </motion.div>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                تم إنشاء الحساب بنجاح 🎉
              </h2>
              <p className="text-gray-600 mb-8">
                تم إنشاء حسابك بنجاح. يمكنك الآن تسجيل الدخول.
              </p>

              <Button
                asChild
                className="w-full bg-[rgb(249,130,47)] hover:bg-[rgb(240,110,30)]"
              >
                <Link href="/login">
                  تسجيل الدخول <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen via-white py-8 px-4">
      <div className="max-w-2xl mx-auto" dir="rtl">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 bg-[rgb(249,130,47)] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            إنشاء حساب جديد
          </h1>
          <p className="text-gray-600">انضم إلينا وابدأ رحلتك</p>
        </motion.div>

        {/* شريط التقدم */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div
                key={i}
                className={`flex items-center ${
                  i < totalSteps - 1 ? 'flex-1' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    i + 1 <= currentStep
                      ? 'bg-[rgb(249,130,47)] text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {i + 1}
                </div>
                {i < totalSteps - 1 && (
                  <div
                    className={`flex-1 h-1 mx-4 rounded ${
                      i + 1 < currentStep
                        ? 'bg-[rgb(249,130,47)]'
                        : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>المعلومات الأساسية</span>
            <span>بيانات الحساب</span>
          </div>
        </motion.div>

        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl">
              {currentStep === 1 && 'المعلومات الأساسية'}
              {currentStep === 2 && 'بيانات الحساب'}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && 'ابدأ بإدخال معلوماتك الشخصية'}
              {currentStep === 2 && 'قم بإعداد بيانات الدخول الخاصة بك'}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -20, opacity: 0 }}
                      className="grid grid-cols-2 gap-4"
                    >
                      <TextFormEle
                        form={form}
                        name="firstName"
                        label="الاسم الأول"
                        placeholder="محمد"
                      />
                      <TextFormEle
                        form={form}
                        name="lastName"
                        label="اسم العائلة"
                        placeholder="أحمد"
                      />
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -20, opacity: 0 }}
                      className="space-y-4"
                    >
                      <TextFormEle
                        form={form}
                        name="email"
                        label="البريد الإلكتروني"
                        placeholder="example@email.com"
                        type="email"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <TextFormEle
                          form={form}
                          name="password"
                          label="كلمة المرور"
                          placeholder="••••••••"
                          type={showPassword ? 'text' : 'password'}
                        />
                        <TextFormEle
                          form={form}
                          name="confirmPassword"
                          label="تأكيد كلمة المرور"
                          placeholder="••••••••"
                          type={showConfirmPassword ? 'text' : 'password'}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {currentStep === totalSteps && (
                  <div className="flex items-center space-x-2 p-4 bg-gray-50 rounded-lg">
                    <Checkbox id="terms" required />
                    <Label htmlFor="terms" className="text-sm text-gray-700">
                      أوافق على{' '}
                      <Link
                        href="/terms"
                        className="text-[rgb(249,130,47)] underline"
                      >
                        الشروط والأحكام
                      </Link>{' '}
                      و{' '}
                      <Link
                        href="/privacy"
                        className="text-[rgb(249,130,47)] underline"
                      >
                        سياسة الخصوصية
                      </Link>
                    </Label>
                  </div>
                )}

                <div className="flex justify-between pt-4">
                  {currentStep > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      className="flex items-center gap-2 bg-transparent"
                    >
                      <ArrowRight className="w-4 h-4 rotate-180" />
                      السابق
                    </Button>
                  )}

                  <div className="ml-auto">
                    {currentStep < totalSteps ? (
                      <Button
                        type="button"
                        onClick={nextStep}
                        className="bg-[rgb(249,130,47)] hover:bg-[rgb(240,110,30)] flex items-center gap-2"
                      >
                        التالي
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="bg-[rgb(249,130,47)] hover:bg-[rgb(240,110,30)] flex items-center gap-2"
                      >
                        {isLoading ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                            className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                          />
                        ) : (
                          <>
                            إنشاء الحساب
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="text-center mt-6 text-sm text-gray-600">
          لديك حساب بالفعل؟{' '}
          <Link
            href="/login"
            className="font-medium text-[rgb(249,130,47)] underline"
          >
            تسجيل الدخول
          </Link>
        </div>
      </div>
    </div>
  );
}
