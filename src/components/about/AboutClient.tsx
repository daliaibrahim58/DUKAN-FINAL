// app/about/page.tsx
'use client';

import { useLocale } from 'next-intl';
import { Locale } from '@/i18n/routing';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ShoppingCart,
  Truck,
  ShieldCheck,
  Globe,
  Users,
  Award,
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutClient() {
  const locale = useLocale() as Locale;
  const localizedLink = (path: string) => `/${locale}${path}`;

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/about/about.jpg"
            alt="Background"
            fill
            className="object-cover blur-sm"
            quality={40} // تقليل الجودة لتحسين LCP
            priority
            placeholder="blur"
            blurDataURL="/about/about-blur.jpg"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-orange-700/80"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'ar' ? 'من نحن' : 'About Us'}
            </h1>
            <p className="text-xl opacity-90 mb-8">
              {locale === 'ar'
                ? 'متجر دكان عبدالعزيز - وجهتك الأولى للأجهزة المنزلية والإلكترونية. نوفر لك أفضل المنتجات بأفضل الأسعار'
                : 'Dukan Abdulaziz - Your premier destination for home appliances and electronics. We offer the best products at competitive prices'}
            </p>
            <Link href={localizedLink('/products')}>
              <Button size="lg" className="gap-2">
                <ShoppingCart className="h-5 w-5" />
                {locale === 'ar' ? 'تسوق الآن' : 'Shop Now'}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              {
                icon: Truck,
                value: '10K+',
                label: locale === 'ar' ? 'منتج متوفر' : 'Products Available',
              },
              {
                icon: Users,
                value: '5K+',
                label: locale === 'ar' ? 'عميل راضٍ' : 'Happy Customers',
              },
              {
                icon: Globe,
                value: '200+',
                label: locale === 'ar' ? 'علامة تجارية' : 'Brands',
              },
              {
                icon: Award,
                value: '100%',
                label: locale === 'ar' ? 'ضمان الجودة' : 'Quality Guarantee',
              },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-lg bg-gray-50 shadow-sm"
              >
                <div className="text-primary mx-auto mb-4">
                  <stat.icon className="h-10 w-10 mx-auto text-primary" />
                </div>
                <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:w-1/2"
            >
              <Image
                src="/about/about2.png"
                alt={locale === 'ar' ? 'مهمتنا' : 'Our Mission'}
                width={600}
                height={400}
                className="rounded-xl shadow-lg"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:w-1/2"
            >
              <Badge variant="outline" className="mb-4">
                {locale === 'ar' ? 'مهمتنا' : 'Our Mission'}
              </Badge>
              <h2 className="text-3xl font-bold mb-6">
                {locale === 'ar' ? 'رسالتنا' : 'Our Mission'}
              </h2>
              <p className="text-gray-600 mb-6">
                {locale === 'ar'
                  ? 'نحن نهدف إلى توفير أحدث الأجهزة المنزلية والإلكترونية بجودة عالية وأسعار منافسة، مع حرصنا على تقديم خدمة عملاء متميزة وضمان رضاكم التام.'
                  : 'We aim to provide the latest home appliances and electronics with high quality and competitive prices, while ensuring exceptional customer service and your complete satisfaction.'}
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary mt-0.5" />
                  <span>
                    {locale === 'ar'
                      ? 'ضمان الجودة بنسبة 100٪'
                      : '100% quality guarantee'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Truck className="h-5 w-5 text-primary mt-0.5" />
                  <span>
                    {locale === 'ar'
                      ? 'توصيل سريع في جميع أنحاء العالم'
                      : 'Fast worldwide delivery'}
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:w-1/2"
            >
              <Image
                src="/about/about3.png"
                alt={locale === 'ar' ? 'تسوق سعيد' : 'Happy Shopping'}
                width={600}
                height={400}
                className="rounded-xl shadow-lg object-cover"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:w-1/2"
            >
              <Badge variant="outline" className="mb-4">
                {locale === 'ar' ? 'لماذا تختارنا؟' : 'Why Choose Us?'}
              </Badge>
              <h2 className="text-3xl font-bold mb-6">
                {locale === 'ar'
                  ? 'تجربة تسوق لا مثيل لها'
                  : 'An Unmatched Shopping Experience'}
              </h2>

              <div className="space-y-6">
                {[
                  {
                    icon: ShoppingCart,
                    title: locale === 'ar' ? 'تشكيلة واسعة' : 'Vast Selection',
                    desc:
                      locale === 'ar'
                        ? 'جميع احتياجات منزلك من أجهزة منزلية، إلكترونيات، ومستلزمات مطبخ في مكان واحد'
                        : 'All your home needs from appliances, electronics, and kitchen supplies in one place',
                    bg: 'bg-black/10',
                  },
                  {
                    icon: ShieldCheck,
                    title: locale === 'ar' ? 'شراء آمن' : 'Secure Shopping',
                    desc:
                      locale === 'ar'
                        ? 'مدفوعات مشفرة وحماية كاملة لبياناتك'
                        : 'Encrypted payments and complete data protection',
                    bg: 'bg-primary/10',
                  },
                  {
                    icon: Truck,
                    title:
                      locale === 'ar'
                        ? 'توصيل سريع'
                        : 'Lightning Fast Delivery',
                    desc:
                      locale === 'ar'
                        ? 'توصيل في نفس اليوم متاح في العديد من المناطق'
                        : 'Same-day delivery available in many areas',
                    bg: 'bg-primary/10',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`${item.bg} p-2 rounded-full`}>
                      <item.icon className="h-5 w-5 text-black" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button className="mt-8" asChild>
                <Link href={localizedLink('/products')}>
                  {locale === 'ar' ? 'اكتشف المزيد' : 'Discover More'}
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              {locale === 'ar' ? 'قيمنا' : 'Our Values'}
            </Badge>
            <h2 className="text-3xl font-bold mb-4">
              {locale === 'ar' ? 'ما نؤمن به' : 'What We Believe In'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {locale === 'ar'
                ? 'الأساس الذي تقوم عليه رؤيتنا وخدمتنا'
                : 'The foundation of our vision and service'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: locale === 'ar' ? 'النزاهة' : 'Integrity',
                description:
                  locale === 'ar'
                    ? 'نلتزم بأعلى معايير الصدق والشفافية'
                    : 'We uphold the highest standards of honesty and transparency',
              },
              {
                icon: Users,
                title: locale === 'ar' ? 'تركيز العملاء' : 'Customer Focus',
                description:
                  locale === 'ar'
                    ? 'عملائنا هم قلب كل ما نقوم به'
                    : 'Our customers are at the heart of everything we do',
              },
              {
                icon: Globe,
                title: locale === 'ar' ? 'الابتكار' : 'Innovation',
                description:
                  locale === 'ar'
                    ? 'نبحث دائماً عن طرق أفضل لخدمتكم'
                    : 'We constantly seek better ways to serve you',
              },
              {
                icon: Award,
                title: locale === 'ar' ? 'التميز' : 'Excellence',
                description:
                  locale === 'ar'
                    ? 'لا نقبل إلا بالأفضل لمنتجاتنا وخدماتنا'
                    : 'We accept nothing but the best for our products and services',
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">
              {locale === 'ar'
                ? 'جاهزون لبدء رحلة التسوق الخاصة بك؟'
                : 'Ready to start your shopping journey?'}
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              {locale === 'ar'
                ? 'انضم إلى ملايين العملاء الراضين عنا'
                : 'Join millions of satisfied customers'}
            </p>
            <div className="flex gap-4 justify-center">
              <Link href={localizedLink('/products')}>
                <Button size="lg" variant="secondary">
                  {locale === 'ar' ? 'تصفح المنتجات' : 'Browse Products'}
                </Button>
              </Link>
              <Link href={localizedLink('/contact')}>
                <Button size="lg" className="text-blue-950" variant="outline">
                  {locale === 'ar' ? 'اتصل بنا' : 'Contact Us'}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
