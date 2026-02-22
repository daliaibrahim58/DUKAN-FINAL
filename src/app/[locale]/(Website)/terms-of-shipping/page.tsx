import { useLocale } from "next-intl"
import type { Locale } from "@/i18n/routing"

export default function TermsOfShippingPage() {
  const locale = useLocale() as Locale
  const isRTL = locale === "ar"

  return (
    <div className={`min-h-screen bg-gray-50 py-12 ${isRTL ? "rtl" : "ltr"}`}>
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {locale === "ar" ? "سياسة الشحن" : "Shipping Policy"}
          </h1>
          <p className="text-gray-600">
            {locale === "ar" 
              ? "آخر تحديث: أغسطس 2025" 
              : "Last updated: August 2025"
            }
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          {locale === "ar" ? (
            // Arabic Content
            <>
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                  <div className="bg-blue-100 rounded-full p-2 mr-3">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  الشروط العامة
                </h2>
                
                <div className="space-y-6">
                  <div className="bg-blue-50 border-r-4 border-blue-400 p-6 rounded-lg">
                    <div className="flex items-start">
                      <div className="bg-blue-500 text-white rounded-full p-2 ml-4 mt-1">
                        <span className="text-sm font-bold">1</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        عند قیام العمیل بإجراء طلب شراء عبر الموقع، سیتم إرسال رسالة تأكید عبر البرید الإلكتروني لتأكید استلام الطلب.
                      </p>
                    </div>
                  </div>

                  <div className="bg-green-50 border-r-4 border-green-400 p-6 rounded-lg">
                    <div className="flex items-start">
                      <div className="bg-green-500 text-white rounded-full p-2 ml-4 mt-1">
                        <span className="text-sm font-bold">2</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        نحن ندرك أن العمیل قد یرتكب خطأً أثناء عملیة الشراء. إذا حدث ذلك، نرجو منك الاتصال بنا عبر البرید الإلكتروني: (أو تقدیم طلب عبر صفحة (اتصل بنا)
                      </p>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border-r-4 border-yellow-400 p-6 rounded-lg">
                    <div className="flex items-start">
                      <div className="bg-yellow-500 text-white rounded-full p-2 ml-4 mt-1">
                        <span className="text-sm font-bold">3</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        لضمان تجربة تسوق سلسة، یُرجى من العمیل التحقق من دقة جمیع المعلومات الشخصیة المقدمة، بما في ذلك الاسم، العنوان، ورقم الھاتف المحمول.
                      </p>
                    </div>
                  </div>

                  <div className="bg-purple-50 border-r-4 border-purple-400 p-6 rounded-lg">
                    <div className="flex items-start">
                      <div className="bg-purple-500 text-white rounded-full p-2 ml-4 mt-1">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-2">مدة التوصيل</h3>
                        <p className="text-gray-700 leading-relaxed">
                          یتم توصیل الطلبات عادةً خلال فترة تتراوح بین یومین إلى 6 أیام عمل، حسب عنوان العمیل وإجراءاتنا لمعالجة الطلب. خلال ھذه الفترة، سیتواصل مندوبنا أو مندوب الشحن التابع لأحد شركائنا اللوجستیین مع العمیل ھاتفیًا لتسلیم الطلب أو لتحدید موعد آخر لاستلامھ.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-50 border-r-4 border-red-400 p-6 rounded-lg">
                    <div className="flex items-start">
                      <div className="bg-red-500 text-white rounded-full p-2 ml-4 mt-1">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-red-800 mb-2">تحذير هام - رفض الاستلام</h3>
                        <p className="text-gray-700 leading-relaxed">
                          في حال رفض العمیل استلام الطلب، وبعد التحقق من سبب الرفض، تحتفظ www.FLOCALLYEG.com/ بالحق في اتخاذ الإجراءات القانونیة المناسبة، والتي قد تشمل إغلاق الحساب، إلغاء الطلب، ومنع العمیل من إجراء أي عملیات شراء مستقبلیة.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 border-r-4 border-orange-400 p-6 rounded-lg">
                    <div className="flex items-start">
                      <div className="bg-orange-500 text-white rounded-full p-2 ml-4 mt-1">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-orange-800 mb-2">سياسة الحساب الواحد</h3>
                        <p className="text-gray-700 leading-relaxed">
                          یجب أن یكون لكل عمیل حساب واحد فقط، كما یُسمح باستخدام القسائم مرة واحدة فقط. في حال انتھاك ھذه الشروط، یحق لـ www.FLOCALLYEG.com اتخاذ الإجراءات القانونیة اللازمة، بما في ذلك إغلاق الحساب، إلغاء الطلب، ومنع العمیل من إكمال أي عملیات شراء في المستقبل.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                  <div className="bg-indigo-100 rounded-full p-2 ml-3">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </div>
                  حق الإلغاء
                </h2>

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 p-6 rounded-lg">
                    <div className="flex items-start">
                      <div className="bg-indigo-500 text-white rounded-full p-2 ml-4 mt-1 flex-shrink-0">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-indigo-800 mb-2">إلغاء الطلب</h3>
                        <p className="text-gray-700 leading-relaxed">
                          یحق للعمیل إلغاء طلبھ خلال یوم واحد من تاریخ الشراء، شریطة أن یكون المنتج لم تتم معالجتھ بعد.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 p-6 rounded-lg">
                    <div className="flex items-start">
                      <div className="bg-red-500 text-white rounded-full p-2 ml-4 mt-1 flex-shrink-0">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-red-800 mb-2">المنتجات المشحونة</h3>
                        <p className="text-gray-700 leading-relaxed">
                          إذا تم شحن المنتج وخرج من مقرنا في طریقھ إلى العمیل، لن یكون بالإمكان إرجاعھ. في ھذه الحالة، یُرجى الاطلاع على (سیاسة الإرجاع).
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </>
          ) : (
            // English Content
            <>
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">General Terms</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our shipping policy outlines the terms and conditions for order processing and delivery.
                  Please read carefully to understand our shipping procedures and your rights as a customer.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipping Information</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">Order Confirmation</h3>
                    <p className="text-gray-700">
                      You will receive an email confirmation once your order is placed and processed.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">Delivery Time</h3>
                    <p className="text-gray-700">
                      Orders are typically delivered within 2-6 business days, depending on your location.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">Contact Information</h3>
                    <p className="text-gray-700">
                      Please ensure all personal information including name, address, and phone number are accurate.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cancellation Policy</h2>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Orders can be cancelled within 24 hours of purchase if not yet processed</li>
                  <li>Once shipped, orders cannot be cancelled - please refer to our return policy</li>
                  <li>One account per customer policy applies</li>
                  <li>Coupons can only be used once per account</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
                <p className="text-gray-700 mb-4">
                  If you have any questions about our shipping policy, please contact us:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Email: support@flocally.com</li>
                  <li>Phone: +20 123 456 7890</li>
                  <li>Contact form on our website</li>
                </ul>
              </section>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-8 text-center">
          <p className="text-sm text-gray-500">
            {locale === "ar" 
              ? "© 2025 Flocally. جميع الحقوق محفوظة." 
              : "© 2025 Flocally. All rights reserved."
            }
          </p>
        </div>
      </div>
    </div>
  )
}