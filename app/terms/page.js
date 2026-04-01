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
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const sections = [
  {
    id: 'acceptance',
    titleEn: '1. Acceptance of Terms',
    titleAr: '١. قبول الشروط',
    contentEn: [
      'By accessing or using any services provided by Sienna Leily Spa And Beauty Salon L.L.C-FZ, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. These terms apply to all services, whether booked via our website, WhatsApp (+971 50 258 8047), telephone, or any other communication channel.',
      'If you do not agree with any part of these terms, please refrain from using our services. Your continued use of our services constitutes acceptance of any modifications to these terms.',
      'These Terms and Conditions are effective as of the date of your first booking or use of our services and remain in effect until terminated by either party in accordance with the provisions herein.',
    ],
    contentAr: [
      'من خلال الوصول إلى أو استخدام أي خدمات تقدمها شركة سيينا ليلي سبا وصالون تجميل ذ.م.م - منطقة حرة، فإنك تقر بأنك قد قرأت وفهمت ووافقت على الالتزام بهذه الشروط والأحكام. تسري هذه الشروط على جميع الخدمات، سواء تم حجزها عبر موقعنا الإلكتروني أو واتساب (+971 50 258 8047) أو الهاتف أو أي قناة اتصال أخرى.',
      'إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى الامتناع عن استخدام خدماتنا. يشكل استمرارك في استخدام خدماتنا قبولاً لأي تعديلات على هذه الشروط.',
      'تسري هذه الشروط والأحكام اعتباراً من تاريخ أول حجز لك أو استخدامك لخدماتنا وتظل سارية حتى يتم إنهاؤها من قبل أي من الطرفين وفقاً للأحكام الواردة هنا.',
    ],
  },
  {
    id: 'services',
    titleEn: '2. Description of Services',
    titleAr: '٢. وصف الخدمات',
    contentEn: [
      'Sienna Leily Spa And Beauty Salon L.L.C-FZ provides premium home-based beauty, wellness, and spa services. Our professionally trained and certified beauticians travel to your preferred location to deliver luxury treatments in the comfort of your home, office, or hotel.',
      'Our services include but are not limited to: hair styling and treatments, facial and skin care treatments, manicure and pedicure services, body massages and spa therapies, bridal and special occasion packages, waxing and threading, eyelash and eyebrow treatments, and henna application.',
      'We currently operate and serve clients in Dubai and Sharjah (United Arab Emirates), with additional locations in Manila (Philippines) and Bangkok (Thailand). Service availability may vary by location and is subject to beautician availability in your area.',
      'All services are performed by licensed, trained, and vetted professionals who carry appropriate certifications and undergo regular skills assessments to maintain our quality standards.',
    ],
    contentAr: [
      'تقدم شركة سيينا ليلي سبا وصالون تجميل ذ.م.م - منطقة حرة خدمات تجميل وعافية وسبا منزلية متميزة. تنتقل خبيرات التجميل المدربات والمعتمدات لدينا إلى موقعك المفضل لتقديم علاجات فاخرة في راحة منزلك أو مكتبك أو فندقك.',
      'تشمل خدماتنا على سبيل المثال لا الحصر: تصفيف وعلاج الشعر، علاجات الوجه والعناية بالبشرة، خدمات المانيكير والباديكير، تدليك الجسم وعلاجات السبا، باقات الزفاف والمناسبات الخاصة، إزالة الشعر بالشمع والخيط، علاجات الرموش والحواجب، وتطبيق الحناء.',
      'نعمل حالياً ونخدم العملاء في دبي والشارقة (الإمارات العربية المتحدة)، مع مواقع إضافية في مانيلا (الفلبين) وبانكوك (تايلاند). قد يختلف توفر الخدمة حسب الموقع ويخضع لتوفر خبيرات التجميل في منطقتك.',
      'يتم تنفيذ جميع الخدمات بواسطة محترفات مرخصات ومدربات وموثقات يحملن الشهادات المناسبة ويخضعن لتقييمات مهارات منتظمة للحفاظ على معايير الجودة لدينا.',
    ],
  },
  {
    id: 'booking',
    titleEn: '3. Booking & Cancellation Policy',
    titleAr: '٣. سياسة الحجز والإلغاء',
    contentEn: [
      'Bookings can be made through our website, WhatsApp (+971 50 258 8047), or by contacting our customer service team directly. All bookings are subject to availability and confirmation by our team.',
      'A booking is considered confirmed only after you receive a written confirmation from us via WhatsApp, email, or SMS. We recommend booking at least 24 hours in advance to ensure availability of your preferred beautician and time slot.',
      'Cancellation Policy: Cancellations made more than 12 hours before the scheduled appointment will receive a full refund or credit. Cancellations made between 6 and 12 hours before the appointment are subject to a 25% cancellation fee. Cancellations made less than 6 hours before the appointment or no-shows are subject to a 50% cancellation fee.',
      'We reserve the right to cancel or reschedule appointments due to unforeseen circumstances, including but not limited to beautician illness, severe weather conditions, or safety concerns. In such cases, we will offer a full reschedule at your convenience or a complete refund.',
      'For bridal packages and large group bookings, a non-refundable deposit of 30% is required at the time of booking. The remaining balance is due upon completion of services.',
    ],
    contentAr: [
      'يمكن إجراء الحجوزات من خلال موقعنا الإلكتروني أو واتساب (+971 50 258 8047) أو بالاتصال بفريق خدمة العملاء مباشرة. تخضع جميع الحجوزات للتوفر والتأكيد من فريقنا.',
      'يُعتبر الحجز مؤكداً فقط بعد تلقيك تأكيداً كتابياً منا عبر واتساب أو البريد الإلكتروني أو الرسائل القصيرة. نوصي بالحجز قبل 24 ساعة على الأقل لضمان توفر خبيرة التجميل المفضلة لديك والموعد المناسب.',
      'سياسة الإلغاء: الإلغاء قبل أكثر من 12 ساعة من الموعد المحدد يحصل على استرداد كامل أو رصيد. الإلغاء بين 6 و12 ساعة قبل الموعد يخضع لرسوم إلغاء بنسبة 25%. الإلغاء قبل أقل من 6 ساعات من الموعد أو عدم الحضور يخضع لرسوم إلغاء بنسبة 50%.',
      'نحتفظ بالحق في إلغاء أو إعادة جدولة المواعيد بسبب ظروف غير متوقعة، بما في ذلك على سبيل المثال لا الحصر مرض خبيرة التجميل أو الظروف الجوية القاسية أو مخاوف السلامة. في مثل هذه الحالات، سنقدم إعادة جدولة كاملة حسب راحتك أو استرداد كامل.',
      'بالنسبة لباقات الزفاف وحجوزات المجموعات الكبيرة، يلزم دفع عربون غير قابل للاسترداد بنسبة 30% وقت الحجز. يُستحق الرصيد المتبقي عند إتمام الخدمات.',
    ],
  },
  {
    id: 'pricing',
    titleEn: '4. Pricing & Payment',
    titleAr: '٤. التسعير والدفع',
    contentEn: [
      'All prices listed on our website and promotional materials are in United Arab Emirates Dirhams (AED) unless otherwise stated. Prices are inclusive of service charges but may be subject to applicable VAT as per UAE federal tax regulations.',
      'We accept payment via cash, credit/debit cards, bank transfers, and approved digital payment methods. Payment is due upon completion of services unless a prior arrangement has been made for advance payment.',
      'Prices are subject to change without prior notice. However, any price confirmed at the time of booking will be honored for that specific appointment. Promotional offers and discounts cannot be combined unless explicitly stated.',
      'Additional charges may apply for services rendered outside standard operating hours, services in remote locations requiring extended travel, or special requests for premium products. These will be communicated and agreed upon before the appointment is confirmed.',
      'Tips and gratuities are appreciated but entirely at the client\'s discretion and are not included in the service pricing.',
    ],
    contentAr: [
      'جميع الأسعار المدرجة على موقعنا الإلكتروني والمواد الترويجية بالدرهم الإماراتي ما لم يُذكر خلاف ذلك. الأسعار شاملة لرسوم الخدمة ولكن قد تخضع لضريبة القيمة المضافة المطبقة وفقاً لأنظمة الضرائب الفيدرالية في الإمارات.',
      'نقبل الدفع نقداً أو ببطاقات الائتمان/الخصم أو التحويلات المصرفية أو طرق الدفع الرقمية المعتمدة. يُستحق الدفع عند إتمام الخدمات ما لم يتم ترتيب مسبق للدفع المقدم.',
      'الأسعار قابلة للتغيير دون إشعار مسبق. ومع ذلك، سيتم احترام أي سعر تم تأكيده وقت الحجز لذلك الموعد المحدد. لا يمكن الجمع بين العروض الترويجية والخصومات ما لم يُذكر ذلك صراحةً.',
      'قد تُطبق رسوم إضافية للخدمات المقدمة خارج ساعات العمل القياسية أو الخدمات في المواقع البعيدة التي تتطلب سفراً ممتداً أو الطلبات الخاصة لمنتجات فاخرة. سيتم إبلاغك والاتفاق عليها قبل تأكيد الموعد.',
      'الإكراميات موضع تقدير ولكنها تعود بالكامل لتقدير العميل وليست مدرجة في أسعار الخدمات.',
    ],
  },
  {
    id: 'home-service',
    titleEn: '5. Home Service Terms',
    titleAr: '٥. شروط الخدمة المنزلية',
    contentEn: [
      'As a home-service beauty provider, our beauticians will travel to your specified location. You are responsible for providing a suitable, clean, and well-lit space for the treatment to be performed safely and effectively.',
      'Please ensure adequate space is available for the beautician to set up equipment and perform the service comfortably. A standard treatment area of at least 2x2 meters with access to a power outlet and running water (where applicable) is recommended.',
      'For hygiene and safety purposes, pets should be kept in a separate room during the service. If a beautician determines that the environment is unsuitable or unsafe for providing services, they reserve the right to decline the appointment, and a cancellation fee may apply.',
      'Our beauticians will arrive with all necessary professional-grade equipment, tools, and products. If you have specific product preferences or allergies, please inform us at the time of booking so we can accommodate your needs.',
      'The client is responsible for providing accurate address details and ensuring easy access to the property. Any delays caused by incorrect address information or access issues may result in a shortened service time, with no reduction in the service fee.',
      'Children under the age of 16 must have a parent or legal guardian present during any beauty treatment.',
    ],
    contentAr: [
      'بصفتنا مقدم خدمات تجميل منزلية، ستنتقل خبيرات التجميل لدينا إلى موقعك المحدد. أنت مسؤول عن توفير مكان مناسب ونظيف ومضاء جيداً لأداء العلاج بأمان وفعالية.',
      'يرجى التأكد من توفر مساحة كافية لخبيرة التجميل لإعداد المعدات وأداء الخدمة بشكل مريح. يُوصى بمنطقة علاج قياسية لا تقل عن 2×2 متر مع إمكانية الوصول إلى مقبس كهربائي ومياه جارية (حيثما ينطبق).',
      'لأغراض النظافة والسلامة، يجب إبقاء الحيوانات الأليفة في غرفة منفصلة أثناء الخدمة. إذا قررت خبيرة التجميل أن البيئة غير مناسبة أو غير آمنة لتقديم الخدمات، فإنها تحتفظ بالحق في رفض الموعد، وقد تُطبق رسوم إلغاء.',
      'ستصل خبيرات التجميل لدينا مع جميع المعدات والأدوات والمنتجات المهنية اللازمة. إذا كانت لديك تفضيلات معينة للمنتجات أو حساسيات، يرجى إبلاغنا وقت الحجز حتى نتمكن من تلبية احتياجاتك.',
      'العميل مسؤول عن تقديم تفاصيل العنوان الدقيقة وضمان سهولة الوصول إلى العقار. أي تأخير ناتج عن معلومات عنوان غير صحيحة أو مشاكل في الوصول قد يؤدي إلى تقليص وقت الخدمة، دون تخفيض في رسوم الخدمة.',
      'يجب أن يكون الأطفال الذين تقل أعمارهم عن 16 عاماً بصحبة أحد الوالدين أو الوصي القانوني أثناء أي علاج تجميلي.',
    ],
  },
  {
    id: 'hygiene',
    titleEn: '6. Hygiene & Safety Standards',
    titleAr: '٦. معايير النظافة والسلامة',
    contentEn: [
      'We adhere to the highest hygiene and safety standards as required by UAE health authorities. All tools and equipment are thoroughly sanitized and sterilized between each client appointment.',
      'Our beauticians use disposable items wherever possible, including gloves, applicators, wax strips, and protective covers. All products used are from reputable brands, dermatologically tested, and stored according to manufacturer guidelines.',
      'Clients are advised to inform us of any skin conditions, allergies, medical conditions, recent surgeries, or pregnancies prior to the appointment. A patch test may be recommended for certain treatments, and we reserve the right to refuse service if we believe it poses a health risk to the client.',
      'In compliance with UAE health regulations, our team follows strict protocols including hand sanitization, use of PPE where required, and regular health screenings for all beauticians.',
      'We reserve the right to refuse service if a client shows symptoms of a contagious illness, to protect both our staff and other clients.',
    ],
    contentAr: [
      'نلتزم بأعلى معايير النظافة والسلامة المطلوبة من السلطات الصحية في الإمارات. يتم تعقيم وتطهير جميع الأدوات والمعدات بشكل شامل بين كل موعد عميل.',
      'تستخدم خبيرات التجميل لدينا مواد يمكن التخلص منها حيثما أمكن، بما في ذلك القفازات والأدوات التطبيقية وشرائح الشمع والأغطية الواقية. جميع المنتجات المستخدمة من علامات تجارية مرموقة ومختبرة جلدياً ومخزنة وفقاً لإرشادات الشركة المصنعة.',
      'يُنصح العملاء بإبلاغنا بأي حالات جلدية أو حساسيات أو حالات طبية أو عمليات جراحية حديثة أو حمل قبل الموعد. قد يُوصى بإجراء اختبار حساسية لبعض العلاجات، ونحتفظ بالحق في رفض الخدمة إذا اعتقدنا أنها تشكل خطراً صحياً على العميل.',
      'امتثالاً للوائح الصحية في الإمارات، يتبع فريقنا بروتوكولات صارمة بما في ذلك تعقيم اليدين واستخدام معدات الحماية الشخصية عند الحاجة والفحوصات الصحية المنتظمة لجميع خبيرات التجميل.',
      'نحتفظ بالحق في رفض الخدمة إذا ظهرت على العميل أعراض مرض معدٍ، لحماية موظفينا وعملائنا الآخرين.',
    ],
  },
  {
    id: 'liability',
    titleEn: '7. Limitation of Liability',
    titleAr: '٧. تحديد المسؤولية',
    contentEn: [
      'Sienna Leily Spa And Beauty Salon L.L.C-FZ strives to deliver the highest quality services. However, individual results may vary depending on skin type, hair type, health conditions, and other personal factors.',
      'We shall not be held liable for any adverse reactions resulting from undisclosed allergies, medical conditions, or failure to follow pre-treatment or post-treatment instructions provided by our beauticians.',
      'Our total liability for any claim arising from our services shall not exceed the total amount paid by the client for the specific service in question. We shall not be liable for any indirect, incidental, special, or consequential damages.',
      'We carry appropriate professional liability insurance to cover our services. However, clients are encouraged to communicate any concerns or discomfort during the treatment immediately so our beauticians can take corrective action.',
      'Any complaints regarding services must be reported within 48 hours of the appointment. We will investigate all complaints thoroughly and work to reach a fair resolution, which may include complimentary corrective treatment or a partial refund at our discretion.',
    ],
    contentAr: [
      'تسعى شركة سيينا ليلي سبا وصالون تجميل ذ.م.م - منطقة حرة لتقديم أعلى جودة من الخدمات. ومع ذلك، قد تختلف النتائج الفردية اعتماداً على نوع البشرة ونوع الشعر والحالات الصحية وعوامل شخصية أخرى.',
      'لن نكون مسؤولين عن أي ردود فعل سلبية ناتجة عن حساسيات غير مُفصح عنها أو حالات طبية أو عدم اتباع تعليمات ما قبل أو بعد العلاج المقدمة من خبيرات التجميل لدينا.',
      'لن تتجاوز مسؤوليتنا الإجمالية عن أي مطالبة ناشئة عن خدماتنا المبلغ الإجمالي الذي دفعه العميل مقابل الخدمة المحددة المعنية. لن نكون مسؤولين عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية.',
      'نحمل تأمين مسؤولية مهنية مناسب لتغطية خدماتنا. ومع ذلك، نشجع العملاء على إبلاغ أي مخاوف أو عدم راحة أثناء العلاج فوراً حتى تتمكن خبيرات التجميل لدينا من اتخاذ إجراءات تصحيحية.',
      'يجب الإبلاغ عن أي شكاوى بخصوص الخدمات في غضون 48 ساعة من الموعد. سنحقق في جميع الشكاوى بدقة ونعمل على التوصل إلى حل عادل، والذي قد يشمل علاجاً تصحيحياً مجانياً أو استرداداً جزئياً حسب تقديرنا.',
    ],
  },
  {
    id: 'ip',
    titleEn: '8. Intellectual Property',
    titleAr: '٨. الملكية الفكرية',
    contentEn: [
      'All content on the Sienna Leily Spa And Beauty Salon website, including but not limited to text, graphics, logos, images, videos, service descriptions, and software, is the exclusive property of Sienna Leily Spa And Beauty Salon L.L.C-FZ and is protected by UAE and international copyright, trademark, and intellectual property laws.',
      'The "Sienna Leily" name, logo, and all related marks are registered trademarks of the Company. Unauthorized use, reproduction, or distribution of any content or trademarks is strictly prohibited and may result in legal action.',
      'Clients may not photograph, record, or film our beauticians during service sessions without prior written consent. Any images or content shared on social media must credit Sienna Leily appropriately.',
      'We may photograph or record service results (with client consent) for use in our marketing materials, website, and social media channels. Clients may withdraw their consent at any time by notifying us in writing.',
    ],
    contentAr: [
      'جميع المحتويات الموجودة على موقع سيينا ليلي سبا وصالون تجميل، بما في ذلك على سبيل المثال لا الحصر النصوص والرسومات والشعارات والصور ومقاطع الفيديو وأوصاف الخدمات والبرمجيات، هي ملكية حصرية لشركة سيينا ليلي سبا وصالون تجميل ذ.م.م - منطقة حرة ومحمية بموجب قوانين حقوق النشر والعلامات التجارية والملكية الفكرية في الإمارات والدولية.',
      'اسم "سيينا ليلي" والشعار وجميع العلامات ذات الصلة هي علامات تجارية مسجلة للشركة. يُحظر بشكل صارم الاستخدام غير المصرح به أو إعادة الإنتاج أو توزيع أي محتوى أو علامات تجارية وقد يؤدي إلى إجراءات قانونية.',
      'لا يجوز للعملاء تصوير أو تسجيل خبيرات التجميل لدينا أثناء جلسات الخدمة دون موافقة كتابية مسبقة. يجب أن تنسب أي صور أو محتوى مشترك على وسائل التواصل الاجتماعي إلى سيينا ليلي بشكل مناسب.',
      'قد نقوم بتصوير أو تسجيل نتائج الخدمة (بموافقة العميل) لاستخدامها في موادنا التسويقية وموقعنا الإلكتروني وقنوات التواصل الاجتماعي. يمكن للعملاء سحب موافقتهم في أي وقت بإخطارنا كتابياً.',
    ],
  },
  {
    id: 'conduct',
    titleEn: '9. User Conduct',
    titleAr: '٩. سلوك المستخدم',
    contentEn: [
      'Clients are expected to treat our beauticians and staff with respect and courtesy at all times. Any form of harassment, verbal abuse, discrimination, or inappropriate behavior toward our team members will not be tolerated and will result in immediate termination of the service without refund.',
      'Our beauticians reserve the right to leave the premises immediately if they feel threatened, unsafe, or uncomfortable. In such cases, the full service fee will be charged.',
      'Clients must be present and available at the agreed-upon time. If a beautician arrives and the client is unavailable, a waiting period of up to 15 minutes will be provided. After this period, the appointment may be treated as a no-show.',
      'The consumption of alcohol or substances that may impair judgment during the service is discouraged. Our beauticians may refuse to perform certain treatments if they believe the client\'s condition may compromise safety.',
      'Clients are responsible for the safety of their personal belongings during the service. Sienna Leily is not liable for any loss or damage to personal property.',
    ],
    contentAr: [
      'يُتوقع من العملاء معاملة خبيرات التجميل والموظفين لدينا باحترام ولباقة في جميع الأوقات. لن يُتسامح مع أي شكل من أشكال التحرش أو الإساءة اللفظية أو التمييز أو السلوك غير اللائق تجاه أعضاء فريقنا وسيؤدي إلى إنهاء فوري للخدمة دون استرداد.',
      'تحتفظ خبيرات التجميل لدينا بالحق في مغادرة المكان فوراً إذا شعرن بالتهديد أو عدم الأمان أو عدم الارتياح. في مثل هذه الحالات، سيتم تحصيل رسوم الخدمة كاملة.',
      'يجب أن يكون العملاء حاضرين ومتاحين في الوقت المتفق عليه. إذا وصلت خبيرة التجميل ولم يكن العميل متاحاً، سيتم توفير فترة انتظار تصل إلى 15 دقيقة. بعد هذه الفترة، قد يُعامل الموعد على أنه عدم حضور.',
      'يُنصح بعدم استهلاك الكحول أو المواد التي قد تضعف الحكم أثناء الخدمة. قد ترفض خبيرات التجميل لدينا إجراء علاجات معينة إذا اعتقدن أن حالة العميل قد تعرض السلامة للخطر.',
      'العملاء مسؤولون عن سلامة ممتلكاتهم الشخصية أثناء الخدمة. سيينا ليلي غير مسؤولة عن أي فقدان أو تلف للممتلكات الشخصية.',
    ],
  },
  {
    id: 'governing-law',
    titleEn: '10. Governing Law',
    titleAr: '١٠. القانون الحاكم',
    contentEn: [
      'These Terms and Conditions shall be governed by and construed in accordance with the laws of the United Arab Emirates, including applicable federal laws and the laws of the Emirate of Dubai.',
      'For services provided in the Philippines and Thailand, local laws of the respective jurisdiction shall apply in addition to these terms where applicable.',
      'Any terms not explicitly addressed herein shall be interpreted in accordance with generally accepted commercial practices in the UAE beauty and wellness industry.',
    ],
    contentAr: [
      'تخضع هذه الشروط والأحكام وتُفسر وفقاً لقوانين دولة الإمارات العربية المتحدة، بما في ذلك القوانين الفيدرالية المعمول بها وقوانين إمارة دبي.',
      'بالنسبة للخدمات المقدمة في الفلبين وتايلاند، تُطبق القوانين المحلية للولاية القضائية المعنية بالإضافة إلى هذه الشروط حيثما ينطبق.',
      'أي شروط لم يتم تناولها صراحةً هنا يتم تفسيرها وفقاً للممارسات التجارية المقبولة عموماً في صناعة التجميل والعافية في الإمارات.',
    ],
  },
  {
    id: 'disputes',
    titleEn: '11. Dispute Resolution',
    titleAr: '١١. حل النزاعات',
    contentEn: [
      'In the event of any dispute arising from or in connection with these Terms and Conditions or our services, both parties agree to first attempt to resolve the matter amicably through direct communication and negotiation.',
      'If a dispute cannot be resolved through direct negotiation within 30 days, either party may submit the dispute to mediation administered by a mutually agreed-upon mediator in Dubai, UAE.',
      'If mediation fails to resolve the dispute within 60 days, either party may refer the matter to the competent courts of Dubai, United Arab Emirates, which shall have exclusive jurisdiction over the dispute.',
      'Notwithstanding the above, we reserve the right to seek injunctive or other equitable relief in any court of competent jurisdiction to protect our intellectual property rights or confidential information.',
    ],
    contentAr: [
      'في حالة نشوء أي نزاع من أو فيما يتعلق بهذه الشروط والأحكام أو خدماتنا، يوافق الطرفان أولاً على محاولة حل الأمر ودياً من خلال التواصل المباشر والتفاوض.',
      'إذا لم يمكن حل النزاع من خلال التفاوض المباشر في غضون 30 يوماً، يجوز لأي من الطرفين إحالة النزاع إلى الوساطة التي يديرها وسيط متفق عليه بشكل متبادل في دبي، الإمارات العربية المتحدة.',
      'إذا فشلت الوساطة في حل النزاع في غضون 60 يوماً، يجوز لأي من الطرفين إحالة الأمر إلى المحاكم المختصة في دبي، الإمارات العربية المتحدة، التي يكون لها الاختصاص الحصري على النزاع.',
      'بصرف النظر عما سبق، نحتفظ بالحق في طلب أمر زجري أو أي تعويض عادل آخر في أي محكمة مختصة لحماية حقوق الملكية الفكرية أو المعلومات السرية الخاصة بنا.',
    ],
  },
  {
    id: 'modifications',
    titleEn: '12. Modifications to Terms',
    titleAr: '١٢. تعديلات الشروط',
    contentEn: [
      'Sienna Leily Spa And Beauty Salon L.L.C-FZ reserves the right to modify, update, or revise these Terms and Conditions at any time without prior notice. Changes become effective immediately upon posting on our website.',
      'It is the client\'s responsibility to review these Terms and Conditions periodically. Continued use of our services after any modifications constitutes acceptance of the updated terms.',
      'For significant changes that materially affect client rights or obligations, we will make reasonable efforts to notify clients through our website, email, or WhatsApp communication channels.',
      'The version of these Terms and Conditions in effect at the time of booking shall apply to that specific appointment and the services rendered thereunder.',
    ],
    contentAr: [
      'تحتفظ شركة سيينا ليلي سبا وصالون تجميل ذ.م.م - منطقة حرة بالحق في تعديل أو تحديث أو مراجعة هذه الشروط والأحكام في أي وقت دون إشعار مسبق. تصبح التغييرات سارية فور نشرها على موقعنا الإلكتروني.',
      'تقع على عاتق العميل مسؤولية مراجعة هذه الشروط والأحكام بشكل دوري. يشكل الاستمرار في استخدام خدماتنا بعد أي تعديلات قبولاً للشروط المحدثة.',
      'بالنسبة للتغييرات الجوهرية التي تؤثر مادياً على حقوق أو التزامات العملاء، سنبذل جهوداً معقولة لإخطار العملاء من خلال موقعنا الإلكتروني أو البريد الإلكتروني أو قنوات التواصل عبر واتساب.',
      'تُطبق نسخة هذه الشروط والأحكام السارية وقت الحجز على ذلك الموعد المحدد والخدمات المقدمة بموجبه.',
    ],
  },
  {
    id: 'contact',
    titleEn: '13. Contact Information',
    titleAr: '١٣. معلومات الاتصال',
    contentEn: [
      'For any questions, concerns, or inquiries regarding these Terms and Conditions, please contact us through the following channels:',
      'WhatsApp: +971 50 258 8047 (preferred for quick responses)',
      'Email: info@sienna-leilysalon.com',
      'Our customer service team is available to assist you Saturday through Thursday, from 9:00 AM to 9:00 PM (Gulf Standard Time). We endeavor to respond to all inquiries within 24 hours.',
      'For formal legal correspondence, please direct your communication to: Sienna Leily Spa And Beauty Salon L.L.C-FZ, Dubai, United Arab Emirates.',
    ],
    contentAr: [
      'لأي أسئلة أو استفسارات بخصوص هذه الشروط والأحكام، يرجى التواصل معنا عبر القنوات التالية:',
      'واتساب: +971 50 258 8047 (مفضل للردود السريعة)',
      'البريد الإلكتروني: info@sienna-leilysalon.com',
      'فريق خدمة العملاء لدينا متاح لمساعدتك من السبت إلى الخميس، من الساعة 9:00 صباحاً إلى 9:00 مساءً (بتوقيت الخليج). نسعى للرد على جميع الاستفسارات خلال 24 ساعة.',
      'للمراسلات القانونية الرسمية، يرجى توجيه اتصالاتك إلى: سيينا ليلي سبا وصالون تجميل ذ.م.م - منطقة حرة، دبي، الإمارات العربية المتحدة.',
    ],
  },
];

export default function TermsPage() {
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
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(133,69,107,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(110,56,88,0.3) 0%, transparent 50%)',
            }}
          />
        </div>

        <div className="container-premium relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="label-text mb-4 block">
              {isArabic ? "✦ الشروط والأحكام ✦" : "✦ TERMS & CONDITIONS ✦"}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6">
              {isArabic ? "الشروط" : "Terms"}
              <span className="block text-gradient italic mt-2">
                {isArabic ? "والأحكام" : "& Conditions"}
              </span>
            </h1>
            <p className="text-lg text-white/70">
              {isArabic
                ? "يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام خدماتنا"
                : "Please read these terms and conditions carefully before using our services"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Last Updated */}
      <section className="section section-cream">
        <div className="container-premium">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <p className="text-sm text-[var(--color-text-secondary)]">
              {isArabic ? "آخر تحديث: مارس 2026" : "Last Updated: March 2026"}
            </p>
            <div className="mt-6 max-w-3xl mx-auto">
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                {isArabic
                  ? "تحكم هذه الشروط والأحكام استخدامك لخدمات سيينا ليلي سبا وصالون تجميل ذ.م.م - منطقة حرة. باستخدام خدماتنا فإنك توافق على الالتزام بهذه الشروط."
                  : "These Terms and Conditions govern your use of the services provided by Sienna Leily Spa And Beauty Salon L.L.C-FZ. By using our services, you agree to be bound by these terms."}
              </p>
            </div>
          </motion.div>

          {/* Table of Contents */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-xl mx-auto mb-16 rounded-2xl overflow-hidden"
            style={{
              background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
            }}
          >
            <div className="px-6 py-4" style={{ background: 'linear-gradient(135deg, rgba(133,69,107,0.08), rgba(110,56,88,0.04))' }}>
              <h2 className="text-lg font-display text-[var(--color-text-primary)] text-center">
                {isArabic ? "جدول المحتويات" : "Table of Contents"}
              </h2>
            </div>
            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {sections.map((section, idx) => {
                const titleEn = section.titleEn.replace(/^\d+\.\s*/, '');
                const titleAr = section.titleAr.replace(/^[٠-٩]+\.\s*/, '');
                return (
                  <motion.a
                    key={section.id}
                    href={`#${section.id}`}
                    variants={fadeInUp}
                    className="flex items-center gap-4 px-5 py-3 hover:bg-[rgba(133,69,107,0.05)] transition-colors duration-200 group"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <span className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0" style={{ background: 'linear-gradient(135deg, #85456B, #6E3858)' }}>
                      {idx + 1}
                    </span>
                    <span className="text-sm text-[var(--color-text-secondary)] group-hover:text-[var(--color-secondary)] transition-colors duration-200">
                      {isArabic ? titleAr : titleEn}
                    </span>
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Terms Sections */}
          <div className="max-w-4xl mx-auto space-y-12">
            {sections.map((section, sectionIndex) => (
              <motion.div
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="scroll-mt-32"
              >
                <div
                  className="p-8 md:p-10 rounded-2xl"
                  style={{
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="flex items-start gap-4 mb-6">
                    <span
                      className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                      style={{ background: 'linear-gradient(135deg, #85456B, #6E3858)' }}
                    >
                      {sectionIndex + 1}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-display text-[var(--color-text-primary)] pt-1">
                      {isArabic ? section.titleAr : section.titleEn}
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {(isArabic ? section.contentAr : section.contentEn).map((paragraph, pIndex) => (
                      <p
                        key={pIndex}
                        className="text-[var(--color-text-secondary)] leading-relaxed text-[15px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Notice */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mt-16 text-center p-8 rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(133,69,107,0.08), rgba(110,56,88,0.05))',
              border: '1px solid rgba(133,69,107,0.15)',
            }}
          >
            <h3 className="text-xl font-display text-[var(--color-text-primary)] mb-4">
              {isArabic ? "هل لديك أسئلة حول شروطنا؟" : "Have Questions About Our Terms?"}
            </h3>
            <p className="text-[var(--color-text-secondary)] mb-6 max-w-2xl mx-auto">
              {isArabic
                ? "فريقنا مستعد لمساعدتك في أي استفسارات. لا تتردد في التواصل معنا عبر واتساب أو البريد الإلكتروني."
                : "Our team is ready to help you with any inquiries. Feel free to reach out to us via WhatsApp or email."}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/971502588047"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium transition-transform duration-300 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #85456B, #6E3858)' }}
              >
                {isArabic ? "تواصل عبر واتساب" : "Contact via WhatsApp"}
              </a>
              <a
                href="mailto:info@sienna-leilysalon.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
                style={{
                  border: '1px solid var(--color-secondary)',
                  color: 'var(--color-secondary)',
                }}
              >
                {isArabic ? "أرسل بريد إلكتروني" : "Send an Email"}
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
