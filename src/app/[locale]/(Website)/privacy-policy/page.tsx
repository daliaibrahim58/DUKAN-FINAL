import { useLocale, useTranslations } from "next-intl"
import type { Locale } from "@/i18n/routing"
import { Link } from "@/i18n/routing"
import Image from "next/image"

export default function PrivacyPolicyPage() {
  const locale = useLocale() as Locale
  const isRTL = locale === "ar"

  return (
    <div className={`min-h-screen ${isRTL ? "rtl" : "ltr"} bg-gradient-to-b from-black via-gray-900 to-orange-900`}>
      <div className="container mx-auto px-4 py-8">
        {/* Title Bar */}
        <div className="bg-white rounded-lg p-6 mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-black text-center">
            {locale === "ar" ? "سياسة الخصوصية - دكان عبدالعزيز" : "Privacy Policy - Dukan Abdulaziz"}
          </h1>
        </div>

        {/* Content Sections */}
        <div className="space-y-6 mb-12">
          {/* Information Collection Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-2xl">●</span>
              {locale === "ar" ? "جمع المعلومات" : "Information Collection"}
            </h2>
            <p className="text-white mb-4">
              {locale === "ar" 
                ? "قد نقوم بجمع بعض المعلومات الشخصية التي تقدمونها لنا بشكل مباشر, مثل:" 
                : "We may collect some personal information that you provide to us directly, such as:"}
            </p>
            <ul className="text-white space-y-2 list-none">
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "الاسم الكامل." : "Full Name."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "البريد الإلكتروني." : "Email Address."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "رقم الهاتف أو عنوان الشحن." : "Phone Number or Shipping Address."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "أي بيانات أخرى يتم مشاركتها عند التواصل معنا." : "Any other data shared when communicating with us."}</span>
              </li>
            </ul>
          </div>

          {/* Data Usage Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-2xl">●</span>
              {locale === "ar" ? "تُستخدم البيانات التي يتم جمعها فقط للأغراض التالية:" : "The collected data is used only for the following purposes:"}
            </h2>
            <ul className="text-white space-y-2 list-none mb-4">
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "تحسين جودة خدماتنا وتجربة المستخدم." : "Improving the quality of our services and user experience."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "إدارة الطلبات ومعالجة عمليات الشحن." : "Managing orders and processing shipping operations."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "تقديم دعم خدمة عملاء مميزة." : "Providing excellent customer service support."}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{locale === "ar" ? "إرسال العروض والتحديثات بعد الحصول على موافقتكم." : "Sending offers and updates after obtaining your consent."}</span>
              </li>
            </ul>
            <p className="text-white mb-3">
              {locale === "ar" 
                ? "نلتزم باتخاذ التدابير المناسبة للحفاظ على سرية بياناتكم الشخصية ومنع أي وصول غير مصرح به أو إساءة استخدام لها." 
                : "We are committed to taking appropriate measures to maintain the confidentiality of your personal data and prevent any unauthorized access or misuse thereof."}
            </p>
            <p className="text-white">
              {locale === "ar" 
                ? "كما أننا لا نقوم بجمع أي بيانات شخصية من الذين تقل أعمارهم عن 18 عامًا دون موافقة ولي الأمر." 
                : "Furthermore, we do not collect any personal data from individuals under 18 years of age without parental consent."}
            </p>
          </div>
        </div>

        {/* Footer with Payment Logos */}

        {/* Original Content (Commented Out) */}
        {/* <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
            <>
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">مقدمة</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  توضح سياسة الخصوصية هذه الأساس الذي سنقوم بموجبه بالتعامل مع أي بيانات شخصية، بما في ذلك على سبيل المثال لا الحصر، بيانات الدفع، وغيرها من البيانات الأخرى التي نجمعها منك أو من مصادر آخرى أو تلك التي تقدمها إلينا (يُشار إليها بـ"البيانات") وذلك بغية وصولك واستخدامك لموقع www.FLOCALLYEG.com/ /او التطبيق للهاتف المتحرك (المشار إليها مجتمعة بـ"الموقع")، والخدمات والتطبيقات (المشار إليها مجتمعة بـ"الخدمات"). إننا ندرك أهمية هذه البيانات، ونحن نلتزم بحماية خصوصيتك واحترامها. يرُجى قراءة ما يلي بعناية لفهم ممارساتنا فيما يتعلق بالبيانات. باستخدامك لخدماتنا فإنك توافق على التعامل مع البيانات بما يتفق مع سياسة الخصوصية هذه.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">ما هي البيانات التي قد نقوم بجمعها منك؟</h2>
                <p className="text-gray-700 mb-4">قد نقوم بجمع ومعالجة البيانات التالية:</p>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">البيانات المقدمة عبر النماذج</h3>
                    <p className="text-gray-700">
                      تشمل المعلومات التي تقدمها عند تعبئة النماذج على الموقع، مثل بيانات التسجيل لاستخدام الموقع، الاشتراك في خدماتنا، أو نشر المواد، أو طلب خدمات أخرى.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">البيانات عند المشاركة في العروض</h3>
                    <p className="text-gray-700">
                      المعلومات التي تقدمها عند دخول منافسة أو عرض ترويجي عبر موقعنا، أو عند إكمال استطلاعات الرأي، أو إجراء عمليات تصويت، أو تقديم مراجعات أو شهادات أو ملاحظات.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">البيانات المتعلقة بالصعوبات</h3>
                    <p className="text-gray-700">
                      أي معلومات تقدمها لنا عند إبلاغنا عن صعوبات تواجهها أثناء استخدام موقعنا.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">سجل المراسلات</h3>
                    <p className="text-gray-700">
                      أي مراسلات تحدث بينك وبين فريق الدعم لدينا عند الاتصال بنا.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">البيانات العامة والديموغرافية</h3>
                    <p className="text-gray-700">
                      بيانات غير شخصية ومجمعة.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">تفاصيل الموقع</h3>
                    <p className="text-gray-700">
                      إذا قمت بتحميل أو استخدام تطبيقنا للهاتف المحمول، قد نتمكن من الوصول إلى معلومات عن موقعك وموقع جهازك، بما في ذلك المعرف الفريد لجهازك.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">تفاصيل المعاملات</h3>
                    <p className="text-gray-700">
                      معلومات حول المعاملات التي قمت بإجرائها عبر موقعنا، بالإضافة إلى تفاصيل تجهيز وتسليم المنتجات التي طلبتها.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">تفاصيل جهاز الكمبيوتر</h3>
                    <p className="text-gray-700">
                      معلومات حول جهاز الكمبيوتر الخاص بك، مثل عنوان بروتوكول الإنترنت (IP) الخاص بك، نظام التشغيل، نوع المتصفح، والبيانات المتعلقة باستخدامك العام للإنترنت (مثل استخدام تقنيات تخزين البيانات على جهازك، مثل ملفات تعريف الارتباط وكود تتبع التحويلات وإشارات الويب).
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">عنوان بريدك الإلكتروني</h3>
                    <p className="text-gray-700">
                      عنوان البريد الإلكتروني الذي تم تزويدنا به من قبل الغير الذين أكدوا استحصالهم على موافقتك على مشاركته.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">أي بيانات أخرى</h3>
                    <p className="text-gray-700">
                      أي بيانات أخرى نعتبرها ضرورية لتعزيز تجربتك في استخدام الموقع.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">كيف سنستخدم بياناتك؟</h2>
                <p className="text-gray-700 mb-4">قد نستخدم البيانات الخاصة بك في الحالات التالية:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-3 mr-4">
                  <li><strong>لتزويدك بالمعلومات والخدمات:</strong> لتوفير المعلومات أو المنتجات أو الخدمات التي تطلبها أو التي نعتقد أنك قد تكون مهتمًا بها، بناءً على موافقتك على الاتصال بك لهذا الغرض.</li>
                  <li><strong>تنفيذ الالتزامات:</strong> للوفاء بالالتزامات الناتجة عن أي عقود مبرمة بينك وبين أي جهة أخرى تستخدم موقعنا، أو بينك وبيننا.</li>
                  <li><strong>لتحسين خدماتنا:</strong> لتحسين خدماتنا وتقديم تجارب أفضل وأكثر تخصيصًا.</li>
                  <li><strong>لضمان فاعلية المحتوى:</strong> لضمان تقديم محتوى الموقع بأفضل الطرق التي تناسبك والجهاز الذي تستخدمه.</li>
                  <li><strong>لإبلاغك بالتغييرات:</strong> لإخطارك بأي تغييرات تجريها على الموقع.</li>
                  <li><strong>لأي أسباب ضرورية:</strong> لأي سبب آخر نراه ضروريًا لتحسين تجربة تصفحك للموقع.</li>
                  <li><strong>لإدارة البرامج التحفيزية:</strong> لإدارة البرامج التحفيزية وتلبية طلباتك للحصول على هذه الحوافز، والسماح لك بالمشاركة في المسابقات، وإخطارك في حالة فوزك.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">إلى من يمكننا الإفصاح عن البيانات؟</h2>
                <p className="text-gray-700 mb-4">
                  تعتبر بيانات عملائنا جزءًا أساسيًا من عملنا، لذا فإننا نلتزم بعدم مشاركة هذه البيانات إلا في الحالات المذكورة أدناه ومع الشركات التي تتبنى ممارسات حماية مماثلة على الأقل لتلك الواردة في سياسة الخصوصية:
                </p>

                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">الأطراف الخارجية</h3>
                    <p className="text-gray-700 mb-3">
                      لتقديم خدماتنا، قد نتعاون مع شركات أخرى، سواء كانت تابعة لنا أو مزودي خدمات مستقلين (مثل الشركات اللوجستية التي تتولى توصيل المنتجات إليك، وشركات التسويق، ومقدمي خدمات معالجة الدفع للمعاملات عبر الإنترنت).
                    </p>
                    <p className="text-gray-700">
                      باستخدامك للموقع، فإنك توافق على نقل، وتخزين، واستخدام، والإفصاح عن البيانات بين الشركات التابعة لنا ومزودي الخدمة المستقلين، بغض النظر عن موقعها الجغرافي، مع الالتزام التعاقدي من قبل هذه الشركات باحترام خصوصية البيانات.
                    </p>
                  </div>

                  <div className="border-l-4 border-green-500 pl-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">التسويق والعروض الترويجية</h3>
                    <p className="text-gray-700 mb-3">
                      قد نستخدم بياناتك لتزويدك بمعلومات حول السلع والخدمات التي قد تهمك، بالإضافة إلى تحسين تجربتك في تصفح واستخدام الموقع، والتواصل معك بشأن رسائل الخدمة، والمزايا الجديدة، والتحسينات، والعروض الخاصة، والفعاليات المهمة.
                    </p>
                    <p className="text-gray-700">
                      عند المشاركة في بعض المنافسات أو العروض الترويجية، قد يُطلب منك تقديم بيانات إضافية. يرُجى مراجعة سياسات الخصوصية الخاصة بهذه الأطراف لمعرفة كيفية استخدامهم للبيانات التي يجمعونها.
                    </p>
                  </div>

                  <div className="border-l-4 border-red-500 pl-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">حماية الموقع والمواقع الأخرى</h3>
                    <p className="text-gray-700 mb-3">
                      نفصح عن حساب العميل وبياناته الشخصية عندما نرى أن ذلك مناسباً للامتثال للقوانين أو التحقيقات التي تنفذها السلطات، أو لحماية الحقوق أو الممتلكات أو سلامة مستخدمينا أو الآخرين.
                    </p>
                    <p className="text-gray-700 text-sm bg-yellow-50 border border-yellow-200 p-3 rounded">
                      <strong>تنبيه:</strong> موقعنا قد يحتوي على روابط لمواقع خاصة بشبكات الشركات التي نتعامل معها. تلك المواقع لديها سياسات خصوصية خاصة بها، ولا نتحمل أي مسؤولية عن تلك السياسات.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">ما هي معايير الحماية التي نطبقها؟</h2>
                <p className="text-gray-700 mb-4">
                  نتخذ مجموعة من الخطوات التقنية والتجارية والفنية والإدارية لضمان التعامل مع البيانات بأمان وفقًا لسياسة الخصوصية هذه. تشمل هذه الإجراءات حماية البيانات من الوصول غير المصرح به أو تغييرها أو إفشائها أو إتلافها.
                </p>
                
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-4">
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">إجراءات الحماية التقنية</h3>
                  <ul className="list-disc list-inside text-blue-700 space-y-1 mr-4">
                    <li>تقنيات التشفير لحماية البيانات أثناء النقل</li>
                    <li>جدران حماية إلكترونية خارجية</li>
                    <li>نظام جدار حماية على الخادم</li>
                    <li>مراقبة مستمرة للحماية من الهجمات الضارة</li>
                  </ul>
                </div>

                <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-orange-800 mb-2">مسؤوليتك في الحماية</h3>
                  <p className="text-orange-700 mb-2">
                    من المهم أن تضمن حماية كلمة المرور الخاصة بك والجهاز الذي تستخدمه للوصول إلى موقعنا. أنت المسؤول وحدك عن الحفاظ على سرية كلمة المرور الخاصة بك.
                  </p>
                  <p className="text-orange-700 text-sm">
                    <strong>تذكير:</strong> للأسف، فإن إرسال البيانات عبر الإنترنت ليس آمناً تمامًا. على الرغم من أننا سنبذل قصارى جهدنا لحماية بياناتك، إلا أننا لا نستطيع ضمان حماية البيانات المرسلة إلى موقعنا.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">كيف يمكنك الوصول إلى البيانات وتعديلها؟</h2>
                <p className="text-gray-700 mb-4">
                  يمكنك الوصول إلى مجموعة واسعة من البيانات المتعلقة بحسابك وتعاملاتك مع الموقع، مما يتيح لك عرضها وتحديثها في بعض الحالات. أمثلة على ذلك:
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">معلومات الطلبات</h4>
                    <p className="text-gray-700 text-sm">معلومات محدثة حول أحدث طلبات الشراء التي قمت بها</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">البيانات الشخصية</h4>
                    <p className="text-gray-700 text-sm">الاسم، البريد الإلكتروني، كلمة المرور، المراسلات، وتفضيلات الإعلانات</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">إعدادات الدفع</h4>
                    <p className="text-gray-700 text-sm">معلومات بطاقة الائتمان وطرق الدفع المحفوظة</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">إعدادات الإشعارات</h4>
                    <p className="text-gray-700 text-sm">تفضيلات إشعارات البريد الإلكتروني والتنبيهات</p>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mt-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">ملفات تعريف الارتباط (Cookies)</h4>
                  <p className="text-yellow-700 text-sm">
                    عند تسجيل الدخول إلى الموقع، سيقوم نظامنا بتخزين ملفات تعريف الارتباط لضمان تجربة مستخدم مريحة وسلسة. يمكنك إلغاء تفعيلها عبر إعدادات متصفحك، ولكن قد يؤثر ذلك على عمل الموقع.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">التحديثات على سياسة الخصوصية</h2>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
                  <p className="text-gray-700 mb-3">
                    نظراً للتغييرات المستمرة في عملنا، قد تتطلب سياسة الخصوصية لدينا تعديلات. سنقوم بنشر النسخة المحدثة على الموقع، وستكون سارية المفعول اعتباراً من تاريخ نشرها أو أي موعد نحدده كـ"تاريخ السريان".
                  </p>
                  <p className="text-gray-700 mb-3">
                    قد نرسل لك رسائل تذكيرية عبر البريد الإلكتروني بخصوص تحديثاتنا وشروطنا، لكن يفُضل التحقق من الموقع بانتظام للاطلاع على أحدث التغييرات.
                  </p>
                  <p className="text-gray-700 font-semibold">
                    يجب عليك مراجعة سياسة الخصوصية بشكل دوري، حيث إن استمرارك في استخدام الموقع بعد أي تغييرات يعتبر موافقة منك على النسخة المعدلة من السياسة.
                  </p>
                </div>
              </section>
            </>

        </div> */}
      </div>
    </div>
  )
}
