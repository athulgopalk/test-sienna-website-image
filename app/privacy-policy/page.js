'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/layout/Chatbot';
import PremiumContactFab from '@/components/layout/PremiumContactFab';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function PrivacyPolicyPage() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const isArabic = language === 'ar';

  useEffect(() => {
    const savedLang = localStorage.getItem('sl-language') || 'en';
    const savedTheme = localStorage.getItem('sl-theme') || 'light';
    setLanguage(savedLang);
    setTheme(savedTheme);
    document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-theme', savedTheme);
    setMounted(true);
  }, []);

  if (!mounted) return (
    <div className="min-h-screen bg-[var(--color-bg-light)] flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 border-2 border-[var(--color-secondary)] border-t-transparent rounded-full"
      />
    </div>
  );

  const sections = [
    {
      id: 'information-we-collect',
      title: isArabic ? 'المعلومات التي نجمعها' : 'Information We Collect',
      content: isArabic
        ? [
            'نقوم بجمع المعلومات الشخصية التي تقدمينها لنا طوعًا عند حجز خدماتنا أو التواصل معنا أو التفاعل مع موقعنا الإلكتروني. قد تشمل هذه المعلومات:',
            '• الاسم الكامل ومعلومات الاتصال (رقم الهاتف والبريد الإلكتروني)',
            '• العنوان أو الموقع لتقديم خدمات التجميل والسبا المنزلية',
            '• تفضيلات الخدمة وسجل المواعيد السابقة',
            '• المعلومات المقدمة عبر واتساب (+971 50 258 8047) بما في ذلك استفسارات الخدمة وتأكيدات الحجز',
            '• معلومات الدفع عند إتمام المعاملات',
            '• أي تفضيلات خاصة بالجمال أو معلومات عن الحساسية تشاركينها لضمان خدمة آمنة وشخصية',
          ]
        : [
            'We collect personal information that you voluntarily provide to us when booking our services, contacting us, or interacting with our website. This information may include:',
            '• Full name and contact details (phone number, email address)',
            '• Address or location for home beauty and spa service delivery',
            '• Service preferences and past appointment history',
            '• Information provided via WhatsApp (+971 50 258 8047) including service inquiries and booking confirmations',
            '• Payment information when completing transactions',
            '• Any beauty preferences or allergy information you share to ensure safe and personalized service',
          ],
    },
    {
      id: 'how-we-use-information',
      title: isArabic ? 'كيف نستخدم معلوماتك' : 'How We Use Your Information',
      content: isArabic
        ? [
            'نستخدم المعلومات التي نجمعها للأغراض التالية:',
            '• جدولة وتأكيد وتقديم خدمات التجميل والسبا المنزلية في دبي والشارقة ومانيلا وبانكوك',
            '• تخصيص العلاجات بناءً على تفضيلاتك ومتطلباتك الخاصة',
            '• التواصل معك بشأن المواعيد والعروض الخاصة وتحديثات الخدمة',
            '• معالجة المدفوعات والاحتفاظ بسجلات المعاملات',
            '• تحسين خدماتنا وتجربة العملاء بناءً على ملاحظاتك',
            '• الامتثال للمتطلبات القانونية والتنظيمية في دولة الإمارات العربية المتحدة والسلطات القضائية المعمول بها',
            '• إرسال رسائل تسويقية حول خدماتنا وعروضنا الترويجية (فقط بموافقتك)',
            '• ضمان سلامة وأمن خدماتنا وموظفينا',
          ]
        : [
            'We use the information we collect for the following purposes:',
            '• Scheduling, confirming, and delivering home beauty and spa services across Dubai, Sharjah, Manila, and Bangkok',
            '• Personalizing treatments based on your preferences and special requirements',
            '• Communicating with you regarding appointments, special offers, and service updates',
            '• Processing payments and maintaining transaction records',
            '• Improving our services and customer experience based on your feedback',
            '• Complying with legal and regulatory requirements in the UAE and applicable jurisdictions',
            '• Sending marketing communications about our services and promotions (only with your consent)',
            '• Ensuring the safety and security of our services and staff',
          ],
    },
    {
      id: 'data-sharing',
      title: isArabic ? 'مشاركة البيانات' : 'Data Sharing & Third Parties',
      content: isArabic
        ? [
            'نحن نقدر خصوصيتك ولا نبيع أو نؤجر أو نتاجر بمعلوماتك الشخصية مع أطراف ثالثة لأغراض تسويقية. قد نشارك معلوماتك فقط في الحالات التالية:',
            '• مع أخصائيات التجميل والسبا المعتمدات لدينا اللاتي يقدمن خدماتك - فقط المعلومات اللازمة لإتمام موعدك',
            '• مع مزودي خدمات معالجة الدفع لإتمام المعاملات بشكل آمن',
            '• مع مزودي خدمات التقنية الذين يساعدوننا في تشغيل موقعنا الإلكتروني وأنظمة الحجز',
            '• عندما يقتضي القانون ذلك، مثل الاستجابة لأوامر المحكمة أو العمليات القانونية أو الطلبات الحكومية في دولة الإمارات',
            '• لحماية حقوق أو سلامة شركتنا أو عملائنا أو موظفينا',
            'نطلب من جميع الأطراف الثالثة احترام أمن بياناتك الشخصية ومعاملتها وفقًا للقانون.',
          ]
        : [
            'We value your privacy and do not sell, rent, or trade your personal information to third parties for marketing purposes. We may share your information only in the following circumstances:',
            '• With our certified beauty and spa specialists who deliver your services — only the information necessary to complete your appointment',
            '• With payment processing providers to securely complete transactions',
            '• With technology service providers who help us operate our website and booking systems',
            '• When required by law, such as in response to court orders, legal processes, or government requests in the UAE',
            '• To protect the rights, safety, or property of our company, clients, or staff',
            'We require all third parties to respect the security of your personal data and to treat it in accordance with the law.',
          ],
    },
    {
      id: 'cookies',
      title: isArabic ? 'التخزين المحلي والتفضيلات' : 'Local Storage & Preferences',
      content: isArabic
        ? [
            'لا يستخدم موقعنا الإلكتروني ملفات تعريف الارتباط (الكوكيز) للتتبع أو التحليل. نحن لا نجمع بيانات التصفح أو عناوين IP الخاصة بك.',
            'نستخدم فقط التخزين المحلي (localStorage) في متصفحك لحفظ تفضيلاتك التالية:',
            '• تفضيل اللغة (العربية أو الإنجليزية)',
            '• تفضيل المظهر (الوضع الفاتح أو الداكن)',
            'هذه البيانات تبقى على جهازك فقط ولا يتم إرسالها إلينا أو إلى أي طرف ثالث. يمكنك مسحها في أي وقت من خلال إعدادات متصفحك.',
          ]
        : [
            'Our website does not use cookies for tracking or analytics. We do not collect your browsing data or IP addresses.',
            'We only use your browser\'s localStorage to save the following preferences:',
            '• Language preference (Arabic or English)',
            '• Theme preference (light or dark mode)',
            'This data stays on your device only and is never sent to us or any third party. You can clear it at any time through your browser settings.',
          ],
    },
    {
      id: 'data-security',
      title: isArabic ? 'أمن البيانات' : 'Data Security',
      content: isArabic
        ? [
            'نلتزم بحماية معلوماتك الشخصية ونتخذ تدابير أمنية مناسبة لمنع الوصول غير المصرح به أو التغيير أو الإفصاح أو إتلاف بياناتك. تشمل إجراءاتنا الأمنية:',
            '• تشفير البيانات أثناء النقل باستخدام بروتوكول SSL/TLS',
            '• تقييد الوصول إلى البيانات الشخصية على الموظفين والمتعاقدين الذين يحتاجون إليها لأداء عملهم',
            '• مراجعة منتظمة لممارسات جمع البيانات وتخزينها ومعالجتها',
            '• تدابير أمنية مادية وإلكترونية لحماية البيانات المخزنة',
            'على الرغم من أننا نبذل قصارى جهدنا لحماية بياناتك، لا يمكن لأي طريقة نقل عبر الإنترنت أو تخزين إلكتروني أن تكون آمنة بنسبة 100%. نشجعك على اتخاذ خطوات لحماية معلوماتك الشخصية أيضًا.',
          ]
        : [
            'We are committed to protecting your personal information and implement appropriate security measures to prevent unauthorized access, alteration, disclosure, or destruction of your data. Our security measures include:',
            '• Encryption of data in transit using SSL/TLS protocols',
            '• Restricting access to personal data to employees and contractors who need it to perform their duties',
            '• Regular review of our data collection, storage, and processing practices',
            '• Physical and electronic security measures to protect stored data',
            'While we strive to protect your data, no method of internet transmission or electronic storage is 100% secure. We encourage you to take steps to protect your personal information as well.',
          ],
    },
    {
      id: 'your-rights',
      title: isArabic ? 'حقوقك' : 'Your Rights',
      content: isArabic
        ? [
            'وفقًا لقوانين حماية البيانات المعمول بها في دولة الإمارات العربية المتحدة، لديك الحقوق التالية فيما يتعلق ببياناتك الشخصية:',
            '• حق الوصول: يمكنك طلب نسخة من البيانات الشخصية التي نحتفظ بها عنك',
            '• حق التصحيح: يمكنك طلب تصحيح أي بيانات غير دقيقة أو غير كاملة',
            '• حق الحذف: يمكنك طلب حذف بياناتك الشخصية في ظروف معينة',
            '• حق الاعتراض: يمكنك الاعتراض على معالجة بياناتك لأغراض التسويق المباشر',
            '• حق سحب الموافقة: يمكنك سحب موافقتك على معالجة البيانات في أي وقت',
            '• حق تقييد المعالجة: يمكنك طلب تقييد معالجة بياناتك في حالات محددة',
            'لممارسة أي من هذه الحقوق، يرجى التواصل معنا عبر البريد الإلكتروني info@sienna-leilysalon.com أو واتساب +971 50 258 8047. سنرد على طلبك خلال 30 يومًا.',
          ]
        : [
            'Under applicable data protection laws in the UAE, you have the following rights regarding your personal data:',
            '• Right of Access: You may request a copy of the personal data we hold about you',
            '• Right to Rectification: You may request correction of any inaccurate or incomplete data',
            '• Right to Erasure: You may request deletion of your personal data under certain circumstances',
            '• Right to Object: You may object to the processing of your data for direct marketing purposes',
            '• Right to Withdraw Consent: You may withdraw your consent to data processing at any time',
            '• Right to Restrict Processing: You may request restriction of processing in specific situations',
            'To exercise any of these rights, please contact us at info@sienna-leilysalon.com or via WhatsApp at +971 50 258 8047. We will respond to your request within 30 days.',
          ],
    },
    {
      id: 'childrens-privacy',
      title: isArabic ? 'خصوصية الأطفال' : "Children's Privacy",
      content: isArabic
        ? [
            'خدماتنا مخصصة للأفراد الذين تبلغ أعمارهم 18 عامًا أو أكثر. نحن لا نجمع عن قصد معلومات شخصية من الأطفال دون سن 18 عامًا.',
            'إذا كان العميل تحت سن 18 عامًا، يجب أن يتم الحجز والموافقة من قبل الوالدين أو الوصي القانوني.',
            'إذا علمنا أننا جمعنا بيانات شخصية من طفل دون سن 18 عامًا بدون موافقة الوالدين، سنتخذ خطوات لحذف تلك المعلومات في أقرب وقت ممكن.',
          ]
        : [
            'Our services are intended for individuals aged 18 years and older. We do not knowingly collect personal information from children under the age of 18.',
            'If a client is under 18 years of age, the booking and consent must be provided by a parent or legal guardian.',
            'If we become aware that we have collected personal data from a child under 18 without parental consent, we will take steps to delete that information as soon as possible.',
          ],
    },
    {
      id: 'changes-to-policy',
      title: isArabic ? 'تغييرات على هذه السياسة' : 'Changes to This Policy',
      content: isArabic
        ? [
            'نحتفظ بالحق في تحديث سياسة الخصوصية هذه من وقت لآخر لتعكس التغييرات في ممارساتنا أو المتطلبات القانونية. عند إجراء تغييرات جوهرية:',
            '• سنقوم بتحديث تاريخ "آخر تحديث" في أعلى هذه الصفحة',
            '• قد نخطرك عبر البريد الإلكتروني أو واتساب بالتغييرات المهمة',
            '• سننشر السياسة المحدثة على موقعنا الإلكتروني',
            'نشجعك على مراجعة هذه السياسة بشكل دوري للبقاء على اطلاع بكيفية حمايتنا لمعلوماتك. استمرارك في استخدام خدماتنا بعد أي تغييرات يعني موافقتك على السياسة المحدثة.',
          ]
        : [
            'We reserve the right to update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. When we make material changes:',
            '• We will update the "Last Updated" date at the top of this page',
            '• We may notify you via email or WhatsApp of significant changes',
            '• We will post the updated policy on our website',
            'We encourage you to review this policy periodically to stay informed about how we protect your information. Your continued use of our services after any changes constitutes acceptance of the updated policy.',
          ],
    },
    {
      id: 'contact-us',
      title: isArabic ? 'تواصلي معنا' : 'Contact Us',
      content: isArabic
        ? [
            'إذا كانت لديك أي أسئلة أو مخاوف بشأن سياسة الخصوصية هذه أو ممارسات البيانات لدينا، يرجى عدم التردد في التواصل معنا:',
            '• الشركة: سيينا ليلي سبا آند بيوتي صالون ذ.م.م - منطقة حرة',
            '• البريد الإلكتروني: info@sienna-leilysalon.com',
            '• واتساب: +971 50 258 8047',
            '• مواقع الخدمة: دبي والشارقة (الإمارات العربية المتحدة)، مانيلا (الفلبين)، بانكوك (تايلاند)',
            'نلتزم بمعالجة أي شكاوى أو مخاوف تتعلق بالخصوصية بسرعة وشفافية. هدفنا هو حل أي مشكلة خلال 30 يوم عمل من استلام طلبك.',
          ]
        : [
            'If you have any questions or concerns about this Privacy Policy or our data practices, please do not hesitate to contact us:',
            '• Company: Sienna Leily Spa And Beauty Salon L.L.C-FZ',
            '• Email: info@sienna-leilysalon.com',
            '• WhatsApp: +971 50 258 8047',
            '• Service Locations: Dubai & Sharjah (UAE), Manila (Philippines), Bangkok (Thailand)',
            'We are committed to addressing any privacy-related complaints or concerns promptly and transparently. Our goal is to resolve any issue within 30 business days of receiving your request.',
          ],
    },
  ];

  return (
    <div className={`min-h-screen overflow-x-hidden ${isArabic ? "font-arabic" : ""}`}>
      <Header
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] via-[#2D1B4E] to-[var(--color-primary)]" />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="label-text mb-4 block">
              {isArabic ? "✦ سياسة الخصوصية ✦" : "✦ PRIVACY POLICY ✦"}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6">
              {isArabic ? "سياسة" : "Privacy"}
              <span className="block text-gradient italic mt-2">
                {isArabic ? "الخصوصية" : "Policy"}
              </span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              {isArabic
                ? "نحن في سيينا ليلي سبا آند بيوتي صالون نلتزم بحماية خصوصيتك وبياناتك الشخصية"
                : "At Sienna Leily Spa And Beauty Salon, we are committed to protecting your privacy and personal data"}
            </p>
            <p className="text-sm text-white/50 mt-4">
              {isArabic ? "آخر تحديث: مارس 2026" : "Last Updated: March 2026"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className={`py-16 ${theme === "dark" ? "bg-[#1a1a2e]" : "bg-[#FAF7F2]"}`}>
        <div className="container-premium">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            className={`max-w-4xl mx-auto rounded-2xl p-8 md:p-12 ${
              theme === "dark"
                ? "bg-white/5 border border-white/10"
                : "bg-white border border-[#85456B]/10 shadow-sm"
            }`}
          >
            <p className={`text-lg leading-relaxed ${
              theme === "dark" ? "text-white/80" : "text-[#1A1A2E]/80"
            }`}>
              {isArabic
                ? 'مرحبًا بك في سياسة الخصوصية الخاصة بشركة سيينا ليلي سبا آند بيوتي صالون ذ.م.م - منطقة حرة. تصف هذه السياسة كيفية جمعنا واستخدامنا وحمايتنا لمعلوماتك الشخصية عند استخدام موقعنا الإلكتروني أو حجز خدماتنا أو التواصل معنا عبر واتساب أو البريد الإلكتروني أو أي قناة أخرى. نقدم خدمات التجميل والسبا المنزلية الفاخرة في دبي والشارقة بالإمارات العربية المتحدة، بالإضافة إلى مانيلا في الفلبين وبانكوك في تايلاند. باستخدام خدماتنا، فإنك توافقين على الممارسات الموضحة في هذه السياسة.'
                : 'Welcome to the Privacy Policy of Sienna Leily Spa And Beauty Salon L.L.C-FZ. This policy describes how we collect, use, and protect your personal information when you use our website, book our services, or communicate with us via WhatsApp, email, or any other channel. We provide luxury home beauty and spa services across Dubai and Sharjah in the UAE, as well as Manila in the Philippines and Bangkok in Thailand. By using our services, you agree to the practices outlined in this policy.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Policy Sections */}
      <section className={`py-16 ${theme === "dark" ? "bg-[#12121f]" : "bg-white"}`}>
        <div className="container-premium">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-12"
          >
            {sections.map((section, index) => (
              <motion.div
                key={section.id}
                variants={fadeInUp}
                className={`rounded-2xl p-8 md:p-10 ${
                  theme === "dark"
                    ? "bg-white/5 border border-white/10"
                    : "bg-[#FAF7F2] border border-[#85456B]/10"
                }`}
              >
                {/* Section Number & Title */}
                <div className={`flex items-center gap-4 mb-6 ${isArabic ? "flex-row-reverse" : ""}`}>
                  <span
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    style={{ background: "linear-gradient(135deg, #85456B, #6E3858)" }}
                  >
                    {index + 1}
                  </span>
                  <h2
                    className={`text-2xl md:text-3xl font-display ${
                      theme === "dark" ? "text-white" : "text-[#1A1A2E]"
                    }`}
                  >
                    {section.title}
                  </h2>
                </div>

                {/* Section Content */}
                <div className={`space-y-3 ${isArabic ? "text-right" : "text-left"}`}>
                  {section.content.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className={`leading-relaxed ${
                        paragraph.startsWith('•')
                          ? `${isArabic ? "pr-4" : "pl-4"} ${theme === "dark" ? "text-white/70" : "text-[#1A1A2E]/70"}`
                          : `${theme === "dark" ? "text-white/80" : "text-[#1A1A2E]/80"}`
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className={`py-16 ${theme === "dark" ? "bg-[#1a1a2e]" : "bg-[#FAF7F2]"}`}>
        <div className="container-premium">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-2xl mx-auto"
          >
            <h3
              className={`text-2xl md:text-3xl font-display mb-4 ${
                theme === "dark" ? "text-white" : "text-[#1A1A2E]"
              }`}
            >
              {isArabic ? "هل لديك أسئلة؟" : "Have Questions?"}
            </h3>
            <p className={`mb-8 ${theme === "dark" ? "text-white/60" : "text-[#1A1A2E]/60"}`}>
              {isArabic
                ? "لا تترددي في التواصل معنا إذا كانت لديك أي استفسارات حول سياسة الخصوصية أو كيفية تعاملنا مع بياناتك"
                : "Feel free to reach out if you have any questions about our Privacy Policy or how we handle your data"}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:info@sienna-leilysalon.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg, #85456B, #6E3858)" }}
              >
                {isArabic ? "راسلينا عبر البريد" : "Email Us"}
              </a>
              <a
                href="https://wa.me/971502588047"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all hover:scale-105 border ${
                  theme === "dark"
                    ? "border-white/20 text-white hover:bg-white/10"
                    : "border-[#85456B]/30 text-[#85456B] hover:bg-[#85456B]/5"
                }`}
              >
                {isArabic ? "تواصلي عبر واتساب" : "WhatsApp Us"}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <PremiumContactFab />
      <Footer language={language} />
      <Chatbot language={language} />
    </div>
  );
}
