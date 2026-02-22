import { useTranslations } from 'next-intl';

export default function TermsOfSalePage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 5M7 13l1.5-5M7 13h10m0 0l1.5 5M9 19h6" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
            شروط البيع
          </h1>
          <p className="text-gray-600 text-lg">
            آخر تحديث: يناير 2025
          </p>
        </div>

        {/* Introduction Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-emerald-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">مقدمة</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <p className="text-gray-700 mb-4">
              تشیر شروط البیع إلى الأحكام والشروط التي تحكم عملیة توریـد وتسلیم المشتریات إلیك كمشتري من خلال موقع www.FLOCALLY.com أو عبر تطبیق الھاتف المحمول الخاص بنا، واللذیـن یُشار إلیھما مجتمعین بـ "الموقع"، والذي تُدیره شركة ندا عصمت للتجارة الالكترونیھ عبر الانترنت.
            </p>
            <p className="text-gray-700 mb-4">
              نرجو منك قراءة ھذه الشروط بعنایة قبل متابعة عملیة الشراء عبر الموقع. یُعتبر تقدیمك لأمر الشراء بمثابة موافقة صریحة على شروط البیع ھذه، مما یوجب علیك الالتزام بجمیع ما ورد فیھا بشكل فوري.
            </p>
            <p className="text-gray-700">
              كما ندعوك للاطلاع على سیاسة الخصوصیة الخاصة بنا، حیث إن استخدامك للموقع وأحكام شروط البیع یخضعان لسیاسة الخصوصیة المعتمدة لدینا.
            </p>
          </div>
        </div>

        {/* Order Acceptance Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-blue-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">قبول أمر الشراء</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-r-4 border-blue-500">
                <p className="text-gray-700">
                  يتم قبول أمر الشراء الصادر منك من قبلنا عندما نخطرك بالقبول كتابة (سواء بالبريد الإلكتروني أو برسالة قصيرة على الهاتف المتحرك)، وإذا لم يتيسر لنا قبول أمر الشراء الصادر منك فسوف نُخطرك بذلك كتابة أو من خلال مكالمة هاتفية، ولن يتم خصم قيمة المنتج من حسابك.
                </p>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-r-4 border-green-500">
                <p className="text-gray-700 mb-4">
                  إصدارك لأمر الشراء هو تفويض منك لنا أو لأي طرف ثالث متخصص في عمليات السداد الإلكتروني بخصم قيمة المشتريات من رصيد بطاقتك الائتمانية أو بطاقة الخصم، علماً بأننا نقبل السداد بموجب:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full ml-3"></span>
                    <span className="text-gray-700">بطاقة ائتمانية أو بطاقة الخصم.</span>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full ml-3"></span>
                    <span className="text-gray-700">أو من خلال محفظتك الإلكترونية</span>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full ml-3"></span>
                    <span className="text-gray-700">أو نقداً عند التسليم</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-r-4 border-purple-500">
                <p className="text-gray-700">
                  من أجل تخويل الدفعات ببطاقات ائتمانية/الخصم يجوز أن نطلب منك فتح حساب لدى شركات معالجة المدفوعات الأخرى الخاصة بنا، بما في ذلك قبول الاحكام والشروط الخاصة بها وتقديم التفاصيل الخاصة بك نيابة عنك. وتخولنا أنت بموجبه القيام بذلك ولن نكون مسؤولين أمامك عن أي ضرر أو خسارة قد تتكبدها نتيجة لذلك.
                </p>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border-r-4 border-orange-500">
                <p className="text-gray-700">
                  يجوز لنا أن نضيف أو نلغي بطاقات دفع أو وسائل دفع معينة تم قبولها من قبلنا وذلك في أي وقت ودون أي إخطار مسبق من جانبنا.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Cancellation Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-red-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">إلغاء الطلبات</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-r-4 border-green-500">
                <h3 className="text-lg font-bold text-green-800 mb-3 flex items-center">
                  <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  إلغاء العميل للطلب:
                </h3>
                <p className="text-gray-700">
                  يمكنك إلغاء أمر الشراء فوراً قبل شحن المنتج لأي سبب كان.
                </p>
              </div>

              <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 border-r-4 border-red-500">
                <h3 className="text-lg font-bold text-red-800 mb-4 flex items-center">
                  <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m0 0v-4a2 2 0 011-1h1m0 0V9a2 2 0 012-2h2a2 2 0 012 2v6.5" />
                  </svg>
                  إلغاء الشركة للطلب - يحق لنا إلغاء طلبيتك عند:
                </h3>
                <div className="space-y-3">
                  {[
                    "عدم تسديد قيمة المشتريات عند استحقاقها.",
                    "إخفاقك خلال الفترة الزمنية المعقولة التي نحددها لك في تزويدنا بالمعلومات المطلوبة لتسليم المنتجات إليك.",
                    "عدم سماحك لنا خلال فترة زمنية معقولة بتسليم المنتجات إليك أو إخفاقك في تسلُّمها."
                  ].map((item, index) => (
                    <div key={index} className="flex items-start">
                      <span className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ml-4 flex-shrink-0">
                        {index + 1}
                      </span>
                      <p className="text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-purple-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2v0a2 2 0 01-2-2v-1H8a2 2 0 00-2 2v1a2 2 0 01-2 2H2v-4a6 6 0 016-6z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">توصيل طلبك</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-r-4 border-purple-500">
                  <h3 className="text-lg font-bold text-purple-800 mb-3">تكلفة التوصيل:</h3>
                  <p className="text-gray-700">
                    تكون تكلفة توصيل المنتجات وفقاً للاسعار المذكورة على الموقع.
                  </p>
                </div>
                <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 border-r-4 border-pink-500">
                  <h3 className="text-lg font-bold text-pink-800 mb-3">عرض المعلومات:</h3>
                  <p className="text-gray-700">
                    سيتم عرض هذه المعلومات لك على الموقع.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-r-4 border-yellow-500">
                <h3 className="text-lg font-bold text-yellow-800 mb-4 flex items-center">
                  <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  التأخير في التوصيل:
                </h3>
                <div className="space-y-4">
                  {[
                    "إذا تأخر توصيلنا للمنتج لأسباب خارجة عن إرادتنا فسوف نتصل بك بأسرع ما يمكن لإعلامك بذلك، وسوف نتخذ خطوات للتقليل من تبعات التأخير في التوصيل.",
                    "إذا لم يكن هناك أي شخص في عنوانك لتسلُّم المنتج وتعذرَّ توصيل المنتج بالبريد على عنوان بريدك فسوف نعلمك في حينه عن كيفية تسليم المنتج أو تسلُّمك إياه.",
                    "إذا لم تتمكن من تسلُّم المنتج منا كما هو متفق عليه أو لم تتمكن من إعادة تحديد موعد آخر لتسليم المنتج بعد تعذرُّ تسليمه لك في عنوانك فسوف نتصل بك للحصول على المزيد من التعليمات. سوف نلغي طلبيتك وفقاً لشروط البيع الماثلة عند تعذرُّ اتصالنا بك أو ترتيبنا لموعد جديد للتسليم أو التسلُّم على الرغم من جهودنا المتواصلة في هذا الشأن."
                  ].map((item, index) => (
                    <div key={index} className="flex items-start">
                      <span className="w-3 h-3 bg-yellow-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                      <p className="text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ownership and Invoice Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-teal-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">الملكية والفوترة</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-r-4 border-teal-500">
                <h3 className="text-lg font-bold text-teal-800 mb-3 flex items-center">
                  <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  نقل الملكية:
                </h3>
                <p className="text-gray-700">
                  تصبح المنتجات مملوكة لك بمجرد ان نوصلها إليك في عنوان التسليم وسدادك لقيمتها كاملة.
                </p>
              </div>

              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-r-4 border-cyan-500">
                <h3 className="text-lg font-bold text-cyan-800 mb-3 flex items-center">
                  <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  الفاتورة الإلكترونية:
                </h3>
                <p className="text-gray-700">
                  سوف نصدر فاتورة إلكترونية بقيمة مشترياتك ونرسلها إلى بريدك الإلكتروني الذي تزودنا به.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Obligations Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-indigo-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">الالتزامات القانونية للعملاء</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <p className="text-gray-700 mb-6">
              تقر وتتعهد كطرف في هذا الاتفاق بما يلي:
            </p>
            <div className="grid gap-4">
              {[
                {
                  number: "1",
                  content: "الالتزام بجميع القوانين السارية والتشريعات واللوائح المعمول بها في جميع الأوقات، بما في ذلك، ودون استثناء، جميع تشريعات وقوانين ولوائح حماية الخصوصية.",
                  color: "blue"
                },
                {
                  number: "2",
                  content: "أنك تملك كافة الصلاحيات والأهلية اللازمة للدخول في هذا الاتفاق وسداد المستحقات وفقاً للأحكام والشروط المحددة فيه.",
                  color: "green"
                },
                {
                  number: "3",
                  content: "إذا كنت قد اشتريت المنتج نيابة عن شركة، فإنك تؤكد أنك تمثل تلك الشركة وتعمل بناءً على تفويض للإنابة عنها، وأن الشركة ستلتزم بشروط البيع هذه.",
                  color: "purple"
                },
                {
                  number: "4",
                  content: "تقُدم خدماتنا لك بناءً على نظام \"الحالة التي هي عليها\" دون أي ضمان أو إقرار أو شروط من جانبنا، ونتنصل من أي ضمانات أو إقرارات، سواء كانت صريحة أو ضمنية، تتعلق بأي نوع من الضمانات بما في ذلك، على سبيل المثال لا الحصر، جميع الشروط والإقرارات المتعلقة بقابلية التسويق، أو الملاءمة لغرض معين، أو عدم الانتهاك، أو التوافق، أو أن الخدمات آمنة، أو خالية من الأخطاء، أو تعمل دون انقطاع، أو تقُدم بطريقة سليمة أو في الوقت المناسب.",
                  color: "orange"
                }
              ].map((item, index) => {
                const colorClasses: Record<string, string> = {
                  blue: "from-blue-50 to-indigo-50 border-blue-500 bg-blue-500",
                  green: "from-green-50 to-emerald-50 border-green-500 bg-green-500",
                  purple: "from-purple-50 to-pink-50 border-purple-500 bg-purple-500",
                  orange: "from-orange-50 to-red-50 border-orange-500 bg-orange-500"
                };
                
                return (
                  <div key={index} className={`bg-gradient-to-r ${colorClasses[item.color].split(' bg-')[0]} rounded-xl p-6 border-r-4`}>
                    <div className="flex items-start">
                      <span className={`${colorClasses[item.color].split(' ')[colorClasses[item.color].split(' ').length - 1]} text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold ml-4 flex-shrink-0`}>
                        {item.number}
                      </span>
                      <p className="text-gray-700">{item.content}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* General Terms Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-slate-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-slate-400 to-gray-500 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m0 0v-4a2 2 0 011-1h1m0 0V9a2 2 0 012-2h2a2 2 0 012 2v6.5" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">الأحكام العامة</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl p-6 border-r-4 border-slate-500">
                <h3 className="text-lg font-bold text-slate-800 mb-3">القانون المعمول به:</h3>
                <p className="text-gray-700">
                  تخضع شروط البیع هذه وجمیع الحقوق والواجبات غیر التعاقدیة المرتبطة بها لقوانین جمهوریة مصر العربیة، ویجب تفسیرها وفقاً لها.
                </p>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl p-6 border-r-4 border-gray-500">
                <h3 className="text-lg font-bold text-gray-800 mb-3">تسوية النزاعات:</h3>
                <p className="text-gray-700">
                  في حال واجهتك أي مشكلات تتعلق بخدماتنا، نرجو منك التواصل معنا. سنبذل قصارى جهدنا لحل المشكلة بأسرع وقت ممكن. یتم تسویة أي نزاع أو خلاف ینشأ عن شروط البیع هذه، بما في ذلك أي حقوق أو واجبات غیر تعاقدیة، عن طریق المحاكم المختصة في جمهوریة مصر العربیة.
                </p>
              </div>

              <div className="grid gap-4">
                {[
                  "حقوق الأطراف الثالثة: أي شخص غیر مشارك في شروط البیع هذه لا یمتلك الحق في تنفیذ أي من أحكامها.",
                  "لا تُفسر أي من أحكام هذه الشروط على أنها تعني إقامة شراكة أو وكالة أو مشروع مشترك بین الأطراف. فالعلاقة تظل قائمة بین أطراف مستقلة بشكل واضح.",
                  "على كل طرف اتخاذ الإجراءات اللازمة وتحریر المستندات المطلوبة لضمان تنفیذ شروط البیع بما یتوافق مع القانون المعمول به.",
                  "شروط البیع هذه ملزمة للطرفین وخلفائهم والمفوضین رسمیاً. لا یجوز لك التنازل عن أو نقل أي من حقوقك أو واجباتك بموجب هذه الشروط دون الحصول على موافقة خطیة مسبقة من طرفنا.",
                  "تمثل شروط البیع هذه مع الوثائق المشار إلیها الاتفاق الكامل بین الأطراف فیما یخص الموضوع، وتحل محل أي اتفاقات أو تفاهمات سابقة، سواء كانت شفویة أو خطیة.",
                  "نحتفظ بالحق في تعدیل شروط البیع في أي وقت. سیتم نشر النسخة المعدلة على الموقع وتصبح ساریة فور نشرها. استمرار استخدامك للخدمات بعد أي تعدیلات یعني موافقتك علیها.",
                  "إذا تبین أن أي بند من شروط البیع غیر قانوني أو غیر قابل للتنفیذ، فإنه سیتم استبعاده بینما تبقى بقیة الأحكام ساریة.",
                  "لا یتحمل أي طرف مسؤولیة تأخر أو عدم تنفیذ الالتزامات الناتجة عن أحداث خارجة عن السیطرة، مثل الكوارث الطبیعیة أو القرارات الحكومیة أو انقطاع الخدمات.",
                  "عدم التمسك بأي حكم في شروط البیع لا یُعد تنازلاً عن هذا الحكم أو غیره، إلا إذا تم النص على ذلك خطیاً.",
                  "تبقى جمیع الأحكام التي تنص على استمرار سریانها بعد إنهاء التعاقد ساریة بعد انتهاء أو تعلیق عضویتك."
                ].map((item, index) => (
                  <div key={index} className="flex items-start bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg p-4 border-r-4 border-slate-300">
                    <span className="bg-slate-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ml-4 flex-shrink-0">
                      {index + 1}
                    </span>
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            شكراً لثقتك في FLOCALLY
          </h3>
          <p className="text-gray-600">
            نلتزم بتقديم أفضل خدمة وتجربة شراء آمنة ومريحة
          </p>
        </div>
      </div>
    </div>
  );
}