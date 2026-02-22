import { useLocale } from 'next-intl';
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/routing";
import Image from "next/image";

export default function TermsOfReturnPage() {
  const locale = useLocale() as Locale;
  const isRTL = locale === "ar";

  return (
    <div className={`min-h-screen ${isRTL ? "rtl" : "ltr"} bg-gradient-to-b from-black via-gray-900 to-orange-900`}>
      <div className="container mx-auto px-4 py-8">
        {/* Title Bar */}
        <div className="bg-white rounded-lg p-6 mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-black text-center">
            {locale === "ar" ? "سياسة الشحن والاسترجاع والاستبدال - دكان عبدالعزيز" : "Shipping, Return, and Exchange Policy - Dukan Abdulaziz"}
          </h1>
        </div>

        {/* Content Sections */}
        <div className="space-y-6 mb-12">
          {/* Shipping Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-2xl">●</span>
              {locale === "ar" ? "الشحن" : "Shipping"}
            </h2>
            <ul className="text-white space-y-3 list-none">
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "نوفر خدمة الشحن لجميع المحافظات داخل جمهورية مصر العربية من خلال شركات شحن موثوقة." : "We provide shipping service to all governorates within the Arab Republic of Egypt through trusted shipping companies."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "مدة التوصيل تختلف حسب موقع العميل، وعادة ما تتراوح بين 2 إلى 7 أيام عمل." : "Delivery time varies depending on the customer's location, and usually ranges between 2 to 7 business days."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "يتم تأكيد الطلب عبر الاتصال أو الرسائل قبل الشحن." : "The order is confirmed via call or messages before shipping."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "رسوم الشحن تُحدد بناءً على الموقع الجغرافي وقيمة الطلب, وقد يتم تقديم عروض شحن مجانية في بعض الحملات الترويجية." : "Shipping fees are determined based on the geographical location and order value, and free shipping offers may be provided in some promotional campaigns."}</span>
              </li>
            </ul>
          </div>

          {/* Return Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-2xl">●</span>
              {locale === "ar" ? "الاسترجاع" : "Return"}
            </h2>
            <ul className="text-white space-y-3 list-none">
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "يمكن للعميل استرجاع المنتج خلال 14 يومًا من تاريخ الاستلام بشرط أن يكون بحالته الأصلية وغير مستخدم وبكامل ملحقاته وتغليفه." : "The customer can return the product within 14 days from the date of receipt, provided it is in its original, unused condition, with all its accessories and packaging."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "يتم رد المبلغ للعميل بعد استلام المنتج وفحصه مع خصم رسوم الشحن (إن وجدت)." : "The amount is refunded to the customer after receiving and inspecting the product, with shipping fees deducted (if any)."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "المنتجات المخفضة أو العروض الخاصة قد لا يشملها الاسترجاع إلا في حالة وجود عيب صناعي." : "Discounted products or special offers may not be eligible for return except in case of a manufacturing defect."}</span>
              </li>
            </ul>
          </div>

          {/* Exchange Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-2xl">●</span>
              {locale === "ar" ? "الاستبدال" : "Exchange"}
            </h2>
            <ul className="text-white space-y-3 list-none">
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "يمكن استبدال المنتج خلال 14 يومًا من تاريخ الاستلام بنفس الشروط السابقة (الحالة الأصلية - عدم الاستخدام - التغليف سليم)." : "The product can be exchanged within 14 days from the date of receipt under the same previous conditions (original condition - unused - intact packaging)."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "في حالة وجود عيب مصنعي أو تلف ناتج عن الشحن، يتم استبدال المنتج دون أي رسوم إضافية." : "In case of a manufacturing defect or damage resulting from shipping, the product will be exchanged without any additional fees."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "يمكن للعميل استبدال المنتج بمنتج آخر بنفس القيمة أو أعلى (مع دفع فرق السعر)." : "The customer can exchange the product for another product of the same value or higher (with payment of the price difference)."}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Information Box */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-12 border border-white/20">
          <p className="text-white mb-3 text-center">
            {locale === "ar" ? "للاسترجاع أو الاستبدال، يُرجى التواصل معنا عبر البريد الإلكتروني:" : "For returns or exchanges, please contact us via email:"}
          </p>
          <p className="text-2xl font-bold text-white text-center mb-2">dvkanegrovp@gmail.com</p>
          <p className="text-white text-center">
            {locale === "ar" ? "أو الهاتف / واتساب: 01068464444" : "Or Phone / WhatsApp: 01068464444"}
          </p>
        </div>
      </div>
    </div>
  );
}
