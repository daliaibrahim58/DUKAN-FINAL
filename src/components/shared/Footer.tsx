'use client';

import {
  Facebook,
  Instagram,
  Twitter,
  Phone,
  Mail,
  MapPin,
  Smartphone,
  Monitor,
  ShoppingBag,
  Users,
  Gamepad2,
  Headphones,
  Camera,
  Laptop,
  Watch,
  Dumbbell,
  Youtube,
  Linkedin,
} from 'lucide-react';
import { Link, Locale } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import { useGetAllCategoriesQuery } from '@/redux/features/categoryApi';
import Image from 'next/image';

export default function Footer() {
  const language = useLocale() as Locale;
  const { data: categoriesData, isLoading: categoriesLoading } =
    useGetAllCategoriesQuery();

  // Get the first 3 categories for footer display
  const footerCategories = categoriesData?.data?.categories?.slice(0, 3) || [];

  return (
    <footer dir="rtl" className="border-t border-secondary bg-white text-right mt-7">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* روابط مهمة */}
          <div>
            <h3 className="font-semibold mb-4 text-lg text-foreground">
              روابط مهمة
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-primary transition-colors"
                >
                  سياسة الخصوصيه
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-primary transition-colors"
                >
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  فروعنا
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  عروض دكان عبدالعزيز
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-return"
                  className="hover:text-primary transition-colors"
                >
                  سياسة الاسترجاع
                </Link>
              </li>
            </ul>
          </div>

          {/* الأقسام */}
          <div>
            <h3 className="font-semibold mb-4 text-lg text-foreground">
              الأقسام
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  أجهزة منزلية كبيرة
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  أجهزة منزلية صغيرة
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  أجهزة المطبخ
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  التلفزيونات
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  التكييفات
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  المنزل
                </Link>
              </li>
            </ul>
          </div>

          {/* حسابي */}
          <div>
            <h3 className="font-semibold mb-4 text-lg text-foreground">
              حسابي
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  بيانات الحساب
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  طلباتي
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  قائمة أمنياتي
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  محفظتي
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  مرتجعاتي
                </Link>
              </li>
            </ul>
          </div>

          {/* وسائل التواصل + التطبيقات */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h3 className="font-semibold text-lg text-foreground">
              وسائل التواصل
            </h3>
            <div className="flex space-x-3 rtl:space-x-reverse">
              <Link
                href="#"
                className="text-muted-foreground hover:text-primary"
              >
                <Youtube className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-primary"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.instagram.com/dukan.abdelaziz"
                target="_blank"
                className="text-muted-foreground hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.facebook.com/DukanAbdelAzizStore"
                target="_blank"
                className="text-muted-foreground hover:text-primary"
              >
                <Facebook className="h-5 w-5" />
              </Link>
            </div>

            <div className="flex flex-col space-y-3 mt-4 w-full">
              <a
                href="mailto:info@dukanabdelaziz.com"
                className="flex items-center space-x-2 rtl:space-x-reverse text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>info@dukanabdelaziz.com</span>
              </a>
              <a
                href="tel:201068464444"
                className="flex items-center space-x-2 rtl:space-x-reverse text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>201068464444</span>
              </a>
            </div>

            <p className="text-sm font-medium mt-2">
              حمّل تطبيق دكان عبد العزيز
            </p>
            {/* <div className="flex space-x-3 rtl:space-x-reverse">
              <Image
                src="/badges/appstore.png"
                alt="App Store"
                width={120}
                height={40}
              />
              <Image
                src="/badges/googleplay.png"
                alt="Google Play"
                width={120}
                height={40}
              />
            </div> */}
          </div>
        </div>

        {/* النشرة البريدية */}
        <div className="mt-10 border-t border-secondary pt-8 flex flex-col items-center space-y-4">
          <h4 className="text-sm font-medium text-foreground">
            اشترك في النشرة الإخبارية
          </h4>
          <div className="flex w-full max-w-md border border-secondary rounded-full overflow-hidden">
            <input
              type="email"
              placeholder="أدخل عنوان بريدك الإلكتروني"
              className="flex-1 px-4 py-2 text-sm outline-none bg-white text-foreground placeholder:text-muted-foreground"
            />
            <button className="bg-primary text-primary-foreground px-6 text-sm font-semibold hover:bg-primary/90 transition-colors">
              الإشتراك
            </button>
          </div>
        </div>

        {/* روابط سفلية */}
        <div className="mt-8 text-center text-xs text-muted-foreground space-x-2 rtl:space-x-reverse flex flex-wrap justify-center gap-3">
          <Link href="/privacy-policy" className="hover:text-primary">
            سياسة الخصوصية
          </Link>{' '}
          |
          <Link href="#" className="hover:text-primary">
            ملفات تعريف الارتباط
          </Link>{' '}
          |
          <Link href="/terms-of-use" className="hover:text-primary">
            شروط وأحكام
          </Link>{' '}
          |
          <Link href="/about" className="hover:text-primary">
            عبارة عن
          </Link>{' '}
          |
          <Link href="#" className="hover:text-primary">
            البحث المتقدم
          </Link>{' '}
          |
          <Link href="#" className="hover:text-primary">
            اتصل بنا
          </Link>{' '}
          |
          <Link href="#" className="hover:text-primary">
            خريطة الموقع
          </Link>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          © جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
