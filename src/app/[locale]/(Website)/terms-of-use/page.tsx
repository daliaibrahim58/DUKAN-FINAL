import { useTranslations } from "next-intl";

export default function TermsOfUsePage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            شروط الاستخدام
          </h1>
          <p className="text-gray-600 text-lg">آخر تحديث: يناير 2025</p>
        </div>

        {/* Welcome Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-blue-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-1l-4 4z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              مرحبًا بك في موقع DUKAN ABDELAZIZ.com
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <p className="text-gray-700 mb-4">
              تحدد شروط الاستخدام هذه، إلى جانب أي سياسات أو شروط إضافية (إذا
              كانت قابلة للتطبيق)، الشروط التي تحكم وصولك إلى الموقع واستخدامك
              لجميع الخدمات والتطبيقات المرتبطة به، بما في ذلك تطبيقات الهواتف
              الذكية (ويشار إليها جميعًا بـ "الخدمات".) عند الدخول إلى الموقع أو
              التسجيل فيه أو الاستمرار في استخدام الخدمات، فإنك توافق على
              الالتزام الفوري بشروط الاستخدام.
            </p>
            <p className="text-gray-700 mb-4">
              نحتفظ بالحق في تعديل شروط الاستخدام في أي وقت. استمرارك في استخدام
              الموقع بعد إجراء أي تعديل يعتبر موافقة منك على الشروط المعدلة.
            </p>
            <p className="text-gray-700">
              يعمل هذا الموقع كمنصة للتجارة الإلكترونية، حيث يمكن للشركات عرض
              منتجاتها وبيعها، ويمكن للمؤسسات والأفراد شراء تشكيلة واسعة من
              المنتجات. كما نحتفظ بحقنا في إضافة أو تحديث أو سحب أي من الخدمات
              حسب تقديرنا، دون تحمل أي مسؤولية.
            </p>
          </div>
        </div>

        {/* Registration Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-green-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">التسجيل</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <p className="text-gray-700 mb-6">
              يمكنك التسجيل كمشتري أو بائع والاستفادة من الخدمات المقدمة على
              الموقع إذا كنت تستوفي الشروط التالية:
            </p>

            {/* Buyers Section */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6 border-r-4 border-blue-500">
              <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center">
                <svg
                  className="w-6 h-6 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                للمشترين:
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  يجب أن تكون قد بلغت السن القانونية لشراء المنتجات في بلد
                  إقامتك.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  أن تكون قادراً على توفير عنوان للتسليم في جمهورية مصر العربية.
                </li>
              </ul>
            </div>

            {/* Sellers Section */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-6 border-r-4 border-green-500">
              <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center">
                <svg
                  className="w-6 h-6 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m0 0v-4a2 2 0 011-1h1m0 0V9a2 2 0 012-2h2a2 2 0 012 2v6.5"
                  />
                </svg>
                للبائعين:
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  يجب أن تكون لديك شركة تجارية مسجلة وفقاً للقوانين السارية في
                  دولتك.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  أن تكون حائزاً على ترخيص تجاري ساري المفعول.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  تقديم ما يثبت تفويض الشخص أو الأشخاص المسؤولين عن التسجيل أو
                  استخدام الموقع.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  تقديم إثبات هوية للشخص المفوض.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  تقديم بيانات مصرفية صحيحة ومحدثة.
                </li>
              </ul>
            </div>

            {/* General Notes */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-r-4 border-yellow-500">
              <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center">
                <svg
                  className="w-6 h-6 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                ملاحظات عامة:
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  تقر وتوافق على أنه قد توجد متطلبات إضافية لبعض فئات المنتجات.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  عند التسجيل في الموقع، يجب تقديم جميع المعلومات المطلوبة، ولن
                  يتم قبول طلب التسجيل إذا كانت المعلومات غير كاملة.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  نحتفظ بحق رفض أي طلب تسجيل دون الحاجة إلى توضيح الأسباب.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  نحتفظ أيضاً بحق التحقق من هويتك والبيانات المقدمة لضمان
                  استيفاء متطلبات التسجيل.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                  بمجرد إتمام التسجيل بنجاح، يعتبر تسجيلك سارياً لأجل غير مسمى،
                  مع إمكانية تعليقه أو إلغائه.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* User Responsibilities */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-purple-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">مسؤولياتك</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <p className="text-gray-700 mb-6">
              تقر عند استخدامك للخدمات أو وصولك إليها، بإنك تلتزم بما يلي:
            </p>
            <div className="grid gap-4">
              {[
                "الحفاظ على سرية حسابك وكلمة المرور، وتقييد الوصول إليهما، وتتحمل مسؤولية جميع الأنشطة التي تتم من خلال حسابك.",
                "إخطارنا فوراً في حال حدوث أي استخدام غير مصرح به لحسابك أو كلمة المرور، أو عند اكتشاف أي خرقٍ لمعايير الاستخدام الآمن.",
                "تقديم معلومات دقيقة وكاملة وحديثة عن نفسك واستخدامك للخدمات كما هو مطلوب منا.",
                "عدم الإفصاح عن معلومات المستخدمين التي تحصل عليها من خلال الموقع، باستثناء ما يُلزمك به القانون أو ما نحدده.",
                "التعاون الكامل مع طلباتنا عند طلب معلومات إضافية تتعلق بأهليتك أو استخدامك للخدمات.",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-r-4 border-purple-400"
                >
                  <span className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ml-4 flex-shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Prohibited Activities */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-red-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              الأمور المحظورة
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <p className="text-gray-700 mb-6">
              عند استخدامك للخدمات، فإنك توافق على الامتناع عن:
            </p>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 border-r-4 border-red-500">
                <h3 className="text-lg font-bold text-red-800 mb-4">
                  نشر أو تحميل أي محتوى غير مناسب أو محظور، بما في ذلك:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    "المحتويات غير الملائمة أخلاقياً أو دينياً",
                    "المحتويات المخالفة للقوانين المحلية أو الشريعة الإسلامية أو الأعراف الاجتماعية",
                    "المواد التي تهدد الأمن القومي",
                    "المحتويات المرتبطة بالمقامرة",
                    "التعامل في الأوراق المالية أو الأصول غير المرخصة",
                    "التعامل في الكائنات الحية أو الميتة المحفوظة بوسائل صناعية أو طبيعية",
                    "الأسلحة، الخمور، التبغ، المخدرات، أو المواد المؤثرة على العقل بأي شكل من الأشكال",
                    "المواد المعيبة، المزيفة، التالفة، أو تلك التي قد تسبب ضرراً للمستخدمين",
                    "قسائم غير قابلة للتحويل، والمواد الكيميائية",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-red-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3">
                {[
                  "نشر مواد لا تملك حقوق توزيعها، أو الترويج لمنتجات مزيفة أو مسروقة.",
                  "خرق القوانين أو الأنظمة المعمول بها، أو التحايل على سياساتنا.",
                  "استخدام الخدمات إذا لم تعد تستوفي شروط الأهلية أو كان حسابك موقوفاً.",
                  "عدم دفع ثمن المنتجات التي تشتريها أو عدم تسليم المنتجات التي تبيعها، دون وجود مبرر قانوني لذلك.",
                  "استخدام معلومات الاتصال التي تحصل عليها من الموقع لزيادة مبيعاتك خارج الموقع.",
                  "التلاعب بأسعار المنتجات أو التدخل في قوائم المستخدمين الآخرين.",
                  "اتخاذ إجراءات تضر بتقييم الموقع أو أنظمة التصنيف الخاصة به.",
                  "نشر معلومات كاذبة، مضللة، تشهيرية، أو خادعة.",
                  "نقل حسابك لطرف آخر دون موافقة مسبقة من جانبنا.",
                  "إرسال رسائل غير مرغوب فيها أو نشر فيروسات أو تقنيات تضر بالخدمات أو بمصالح المستخدمين.",
                  "خرق أي من حقوق الملكية الفكرية الخاصة بنا أو بالغير.",
                  "جمع معلومات المستخدمين دون موافقتهم أو التحايل على الإجراءات التقنية لحماية الخدمات.",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start bg-gray-50 rounded-lg p-4 border-r-4 border-red-300"
                  >
                    <span className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ml-4 flex-shrink-0">
                      {index + 11}
                    </span>
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* User Guarantees */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-indigo-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              أنت تضمن وتتعهد وتقر بما يلي
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="grid gap-4">
              {[
                {
                  title: "الامتثال الكامل للقوانين",
                  content:
                    "أنك تلتزم بشكل كامل بجميع القوانين واللوائح المطبقة، بما في ذلك على سبيل المثال لا الحصر قوانين الخصوصية وتنظيم المحتوى.",
                  color: "blue",
                },
                {
                  title: "السلطة القانونية",
                  content:
                    "أنك تملك السلطة الكاملة لإبرام هذا الاتفاق وفقًا لشروط الاستخدام هذه، وأن التزاماتك لا تتعارض مع: أي قوانين أو لوائح حكومية تخضع لها، أي اتفاقيات أخرى تكون طرفًا فيها أو مُلزماً بها.",
                  color: "green",
                },
                {
                  title: "التصرف نيابة عن الشركة",
                  content:
                    "إذا كنت تنشئ حساباً أو تستخدمه بالنيابة عن شركة، فإنك مخول بالتصرف نيابة عنها وتضمن امتثال الشركة لشروط الاستخدام. كما أن الحساب يُعتبر ملكاً لهذه الشركة وتحت إدارتها.",
                  color: "purple",
                },
                {
                  title: "الملكية الفكرية",
                  content:
                    "أنك تملك أو مُخوّل بمنح الحقوق والتراخيص التي تُقدم لنا بموجب شروط الاستخدام هذه.",
                  color: "orange",
                },
                {
                  title: "المحتوى المقدم",
                  content:
                    "أي محتوى تقدمه من خلال الخدمات أو المنتجات التي تعرضها لا ينتهك حقوق الآخرين في أي مكان، بما في ذلك حقوق الملكية الفكرية (سواء كانت مسجلة أم غير مسجلة.)",
                  color: "red",
                },
              ].map((item, index) => {
                const colorClasses: Record<string, string> = {
                  blue: "from-blue-50 to-indigo-50 border-blue-500 text-blue-800",
                  green:
                    "from-green-50 to-emerald-50 border-green-500 text-green-800",
                  purple:
                    "from-purple-50 to-pink-50 border-purple-500 text-purple-800",
                  orange:
                    "from-orange-50 to-yellow-50 border-orange-500 text-orange-800",
                  red: "from-red-50 to-pink-50 border-red-500 text-red-800",
                };

                return (
                  <div
                    key={index}
                    className={`bg-gradient-to-r ${colorClasses[item.color]} rounded-xl p-6 border-r-4`}
                  >
                    <h3 className={`text-lg font-bold mb-3 flex items-center`}>
                      <span className="bg-white bg-opacity-80 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ml-3">
                        {index + 1}
                      </span>
                      {item.title}
                    </h3>
                    <p className="text-gray-700">{item.content}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Service Disclaimer */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-yellow-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              إخلاء المسؤولية
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-r-4 border-yellow-500 mb-6">
              <p className="text-gray-700 mb-4">
                تقديم الخدمات "كما هي" دون أي ضمانات أو تعهدات إضافية. نحن نخلي
                مسؤوليتنا عن أي ضمانات أو تعهدات صريحة أو ضمنية، بما في ذلك على
                سبيل المثال لا الحصر ضمانات الصلاحية للأغراض التجارية أو
                ملاءمتها لغرض معين أو عام، وضمانات عدم مخالفة الحقوق أو كون
                الخدمات آمنة وخالية من العيوب أو تعمل بدون أعطال.
              </p>
            </div>
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border-r-4 border-orange-500">
              <h3 className="text-lg font-bold text-orange-800 mb-3">
                المواصفات والدقة:
              </h3>
              <p className="text-gray-700">
                على الرغم من محاولتنا الحفاظ على الدقة، فإننا لا نضمن أن تكون
                مواصفات المنتجات أو أي محتوى آخر خالياً من الأخطاء أو كاملاً أو
                موثوقاً. إذا كنت مشترياً، فإنك توافق أننا لسنا مسؤولين عن فحص أو
                اختبار القوائم أو المحتوى المقدم من قبلنا أو من الغير، ولن
                تحملنا مسؤولية أي أخطاء أو عيوب فيها. وإذا كنت بائعاً، فإنك
                تتحمل مسؤولية مراجعة دقة المحتوى في قوائمك ولن تحملنا أو مقدمي
                المحتوى المسؤولية عن وجود أي أخطاء أو عدم دقة.
              </p>
            </div>
          </div>
        </div>

        {/* Intellectual Property */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-teal-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              حقوق الملكية الفكرية
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-r-4 border-teal-500">
                <p className="text-gray-700 mb-4">
                  باستثناء ما تم منحه صراحة بموجب هذه الشروط:
                </p>
                <p className="text-gray-700">
                  تعتبر جميع المحتويات الموجودة على الموقع مملوكة لنا أو
                  لمرخصينا، بما في ذلك على سبيل المثال لا الحصر النصوص،
                  الرسومات، الشعارات، الصور، المقاطع الصوتية، التنزيلات الرقمية،
                  والبرمجيات. نحتفظ نحن أو المرخصون لنا (حسب الحالة) بجميع حقوق
                  الملكية والمصالح المتعلقة بالموقع والخدمات، بما في ذلك حقوق
                  الملكية الفكرية المشمولة في هذه الشروط.
                </p>
              </div>
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-r-4 border-cyan-500">
                <p className="text-gray-700 mb-4">
                  كما أن جميع الحقوق والمصالح المرتبطة بأي معلومات أو مواد أو
                  محتويات تقدمها من خلال استخدامك للخدمات، بالإضافة إلى حقوق
                  الملكية الفكرية الخاصة بك التي تم الإشارة إليها في هذه الشروط،
                  ستصبح ملكاً لنا.
                </p>
                <p className="text-gray-700">
                  تقر وتوافق على أنك لا تملك الحق في استخدام علاماتنا التجارية
                  دون موافقة كتابية مسبقة منا. جميع الحقوق التي لم تُمنح لك
                  صراحة بموجب هذه الشروط محفوظة لنا أو لمرخصينا.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Liability Limitations */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-rose-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              تحديد المسؤولية
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-6 border-r-4 border-rose-500 mb-6">
              <h3 className="text-lg font-bold text-rose-800 mb-4">
                لا شيء في هذه الشروط يحد أو يعفي أي طرف من المسؤولية عن:
              </h3>
              <div className="space-y-3">
                {[
                  "الاحتيال أو التدليس الذي يرتكبه هذا الطرف.",
                  "الوفاة أو الإصابة الشخصية الناتجة عن إهمال هذا الطرف.",
                  "أي مسؤوليات أخرى لا يمكن تحديدها أو استثناؤها بموجب القانون المعمول به.",
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <span className="bg-rose-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold ml-3 flex-shrink-0">
                      {index + 1}
                    </span>
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-rose-50 rounded-xl p-6 border-r-4 border-red-500">
              <h3 className="text-lg font-bold text-red-800 mb-4">
                إلى أقصى حد يسمح به القانون المعمول به، لن نتحمل نحن (بما في ذلك
                شركتنا الأم والشركات التابعة لها ومديروها) أي مسؤولية عن أي ضرر
                أو خسارة ناتجة مباشرة أو غير مباشرة عن:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "المحتوى أو المعلومات التي تقدمها أثناء استخدامك للخدمات.",
                  "عدم قدرتك على استخدام الخدمات أو تعطيلها.",
                  "التسعير أو الشحن أو التعليمات المقدمة من قبلنا.",
                  "التأخير أو الانقطاع في تقديم الخدمات.",
                  "الفيروسات أو البرمجيات الضارة التي قد تظهر أثناء استخدامك للخدمات.",
                  "الأخطاء أو الأعطال أو أي عدم دقة في الخدمات.",
                  "تلف جهازك نتيجة استخدام المنتجات المباعة عبر الموقع.",
                  "أفعال أو امتناع عن الفعل من قبل مستخدمي الخدمات الآخرين.",
                  "تعليق حسابك أو أي إجراءات أخرى نتخذها نتيجة استخدامك للخدمات.",
                  "كيفية ظهور القوائم الخاصة بك في نتائج البحث أو توقيتها.",
                  "أي تغييرات على شروط الاستخدام تؤدي إلى تعديل ممارساتك أو خسارتك أو عدم قدرتك على القيام بأعمال تجارية.",
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-red-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Indemnification */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-amber-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">التعويض</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-r-4 border-amber-500 mb-6">
              <p className="text-gray-700 mb-4">
                توافق على تعويضنا نحن وشركتنا الأم والشركات التابعة عن أي خسائر
                أو أضرار أو نفقات (بما في ذلك التكاليف القانونية وأتعاب
                المحامين) التي تنشأ عن:
              </p>
            </div>
            <div className="grid gap-4">
              {[
                "أي ادعاءات من الغير نتيجة لاستخدامك للخدمات.",
                "انتهاكك لأي من الأحكام الواردة في شروط الاستخدام، بما في ذلك الضمانات والتعهدات.",
                "انتهاكك لأي قوانين سارية، بما في ذلك قوانين حماية البيانات.",
                "المحتوى الذي تنشره أو المنتجات التي تدرجها أو العلامات التجارية التي تستخدمها والتي تنتهك حقوق الملكية الفكرية أو الخصوصية أو أي حقوق أخرى للغير.",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 border-r-4 border-amber-400"
                >
                  <span className="bg-amber-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ml-4 flex-shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Service Suspension */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-gray-400 to-slate-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L5.636 5.636"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">تعليق الخدمات</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl p-6 border-r-4 border-gray-500">
              <p className="text-gray-700">
                مع عدم المساس بأ‌ي من الحقوق أو التعويضات أو دون أي مسؤولية
                تجاهك، يحق لنا حد أو تعليق أو سحب إمكانية دخولك او استخدامك
                للخدمات أو إلغاء طلب أي منتجات و/ أو حذف المحتوى المقدم من قبلك
                وفقاً لتقديرنا الخاص. وتجنبا للشك، سيتم رد أي مبالغ تم دفعها
                واستلامها من قبلنا فيما يتعلق بطلب منتجات تم إلغاؤه.
              </p>
            </div>
          </div>
        </div>

        {/* Reporting Violations */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-emerald-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              الإبلاغ عن انتهاك شروط الاستخدام
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border-r-4 border-emerald-500">
              <p className="text-gray-700">
                نحن ملتزمون بضمان توافق المنتجات والمحتوى المعروض على الموقع مع
                شروط الاستخدام المحددة. في حال وجود أي محتوى لا يتوافق مع هذه
                الشروط، نرجو منك إبلاغنا، وسنقوم بالتحقق من الأمر واتخاذ
                الإجراءات اللازمة.
              </p>
            </div>
          </div>
        </div>

        {/* General Terms */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-violet-100">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-violet-400 to-purple-500 rounded-full flex items-center justify-center ml-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m0 0v-4a2 2 0 011-1h1m0 0V9a2 2 0 012-2h2a2 2 0 012 2v6.5"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">الأحكام العامة</h2>
          </div>
          <div className="prose prose-lg max-w-none text-right leading-relaxed">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl p-6 border-r-4 border-violet-500">
                <h3 className="text-lg font-bold text-violet-800 mb-3">
                  القانون المعمول به:
                </h3>
                <p className="text-gray-700">
                  تخضع شروط الاستخدام هذه وجميع الحقوق والواجبات غير التعاقدية
                  المرتبطة بها لقوانين جمهورية مصر العربية، ويجب تفسيرها وفقاً
                  لها.
                </p>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-r-4 border-purple-500">
                <h3 className="text-lg font-bold text-purple-800 mb-3">
                  تسوية النزاعات:
                </h3>
                <p className="text-gray-700">
                  في حال واجهتك أي مشكلات تتعلق بخدماتنا، نرجو منك التواصل معنا.
                  سنبذل قصارى جهدنا لحل المشكلة بأسرع وقت ممكن. يتم تسوية أي
                  نزاع أو خلاف ينشأ عن شروط الاستخدام هذه، بما في ذلك أي حقوق أو
                  واجبات غير تعاقدية، عن طريق المحاكم المختصة في جمهورية مصر
                  العربية.
                </p>
              </div>

              <div className="grid gap-4">
                {[
                  "حقوق الأطراف الثالثة: أي شخص غير مشارك في شروط الاستخدام هذه لا يمتلك الحق في تنفيذ أي من أحكامها.",
                  "لا تُفسر أي من أحكام هذه الشروط على أنها تعني إقامة شراكة أو وكالة أو مشروع مشترك بين الأطراف. فالعلاقة تظل قائمة بين أطراف مستقلة بشكل واضح.",
                  "على كل طرف اتخاذ الإجراءات اللازمة وتحرير المستندات المطلوبة لضمان تنفيذ شروط الاستخدام بما يتوافق مع القانون المعمول به.",
                  "شروط الاستخدام هذه ملزمة للطرفين وخلفائهم والمفوضين رسمياً. لا يجوز لك التنازل عن أو نقل أي من حقوقك أو واجباتك بموجب هذه الشروط دون الحصول على موافقة خطية مسبقة من طرفنا.",
                  "تمثل شروط الاستخدام هذه مع الوثائق المشار إليها الاتفاق الكامل بين الأطراف فيما يخص الموضوع، وتحل محل أي اتفاقات أو تفاهمات سابقة، سواء كانت شفوية أو خطية.",
                  "نحتفظ بالحق في تعديل شروط الاستخدام في أي وقت. سيتم نشر النسخة المعدلة على الموقع وتصبح سارية فور نشرها. استمرار استخدامك للخدمات بعد أي تعديلات يعني موافقتك عليها.",
                  "إذا تبين أن أي بند من شروط الاستخدام غير قانوني أو غير قابل للتنفيذ، فإنه سيتم استبعاده بينما تبقى بقية الأحكام سارية.",
                  "لا يتحمل أي طرف مسؤولية تأخر أو عدم تنفيذ الالتزامات الناتجة عن أحداث خارجة عن السيطرة، مثل الكوارث الطبيعية أو القرارات الحكومية أو انقطاع الخدمات.",
                  "عدم التمسك بأي حكم في شروط الاستخدام لا يُعد تنازلاً عن هذا الحكم أو غيره، إلا إذا تم النص على ذلك خطياً.",
                  "تبقى جميع الأحكام التي تنص على استمرار سريانها بعد إنهاء التعاقد سارية بعد انتهاء أو تعليق عضويتك.",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg p-4 border-r-4 border-gray-300"
                  >
                    <span className="bg-gray-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ml-4 flex-shrink-0">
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
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            شكراً لاختيارك DUKAN ABDELAZIZ
          </h3>
          <p className="text-gray-600">
            نتطلع إلى خدمتك وتقديم أفضل تجربة تسوق إلكتروني
          </p>
        </div>
      </div>
    </div>
  );
}
