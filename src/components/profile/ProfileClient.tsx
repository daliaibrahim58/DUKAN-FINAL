'use client';

import { useSelector } from 'react-redux';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { RootState } from '@/redux/app/store';

export default function ProfileClient() {
  const locale = useLocale();
  const isRTL = locale === 'ar';
  const { user } = useSelector((state: RootState) => state.auth);

  const getUserData = () => {
    if (!user) return null;
    try {
      return typeof user === 'string' ? JSON.parse(user) : user;
    } catch {
      return { email: user };
    }
  };

  const userData = getUserData();

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <p className="text-gray-600">
              {isRTL
                ? 'يرجى تسجيل الدخول لعرض الملف الشخصي'
                : 'Please sign in to view your profile'}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {isRTL ? 'الملف الشخصي' : 'Profile'}
          </h1>
          <p className="text-gray-600">
            {isRTL ? 'إدارة معلومات حسابك' : 'Manage your account information'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  <Avatar className="h-24 w-24">
                    <AvatarImage
                      src=""
                      alt={userData.firstName || userData.email}
                    />
                    <AvatarFallback className="bg-blue-950 text-white text-2xl font-medium">
                      {(userData.firstName || userData.email)
                        .charAt(0)
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <CardTitle className="text-xl">
                  {userData.firstName && userData.lastName
                    ? `${userData.firstName} ${userData.lastName}`
                    : userData.email}
                </CardTitle>
                <CardDescription>{isRTL ? 'عميل' : 'Customer'}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-blue-950 hover:bg-blue-800">
                  {isRTL ? 'تعديل الملف الشخصي' : 'Edit Profile'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Details Card */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl">
                  {isRTL ? 'معلومات الحساب' : 'Account Information'}
                </CardTitle>
                <CardDescription>
                  {isRTL
                    ? 'تفاصيل حسابك الشخصي'
                    : 'Your personal account details'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Mail className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {isRTL ? 'البريد الإلكتروني' : 'Email'}
                      </p>
                      <p className="text-gray-900">{userData.email}</p>
                    </div>
                  </div>

                  {userData.firstName && (
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <User className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          {isRTL ? 'الاسم الأول' : 'First Name'}
                        </p>
                        <p className="text-gray-900">{userData.firstName}</p>
                      </div>
                    </div>
                  )}

                  {userData.lastName && (
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <User className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          {isRTL ? 'اسم العائلة' : 'Last Name'}
                        </p>
                        <p className="text-gray-900">{userData.lastName}</p>
                      </div>
                    </div>
                  )}

                  {userData.phone && (
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <Phone className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          {isRTL ? 'رقم الهاتف' : 'Phone'}
                        </p>
                        <p className="text-gray-900">{userData.phone}</p>
                      </div>
                    </div>
                  )}
                </div>

                {userData.address && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-red-100 rounded-lg mt-1">
                      <MapPin className="h-5 w-5 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {isRTL ? 'العنوان' : 'Address'}
                      </p>
                      <p className="text-gray-900">{userData.address}</p>
                    </div>
                  </div>
                )}

                {userData.createdAt && (
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Calendar className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {isRTL ? 'تاريخ الإنشاء' : 'Member Since'}
                      </p>
                      <p className="text-gray-900">
                        {new Date(userData.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
