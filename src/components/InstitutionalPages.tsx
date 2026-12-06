import React, { useState } from 'react';
import { CheckCircle2, Layers, Mail, ShieldCheck } from 'lucide-react';

interface InstitutionalPageProps {
  page: 'about' | 'privacy' | 'contact' | 'architecture';
  onNavigate: (route: string) => void;
}

export const InstitutionalPages: React.FC<InstitutionalPageProps> = ({ page, onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('استفسار تحريري');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 pt-6">
      <div className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm p-6 sm:p-8 space-y-6">
        {page === 'about' && (
          <>
            <div className="border-b border-[#E5E5E5] dark:border-zinc-800 pb-4 space-y-2">
              <span className="text-xs font-bold text-[#C8102E]">المؤسسة والتحرير</span>
              <h1 className="font-headline font-extrabold text-2xl sm:text-3xl text-[#222222] dark:text-white">
                عن مجلة مدار التقنية
              </h1>
            </div>
            <div className="article-prose text-[#222222] dark:text-gray-200 space-y-4">
              <p>
                <strong>مدار التقنية</strong> بوابة إعلامية رقمية عربية متخصصة في تغطية أخبار الأمن السيبراني، الاختراق الأخلاقي، الذكاء الاصطناعي، أمن المعلومات، الشبكات، التحقيقات الرقمية، وأخبار مسابقات CTF العالمية.
              </p>
              <p>
                تعمل المجلة وفق معايير الصحافة التقنية الرصينة: التحقق المصدري من الثغرات والوثائق، عرض البيانات الرقمية بدقة، وإبراز الكفاءات العربية والعراقية في المحافل الدولية مثل مشاركة الباحث أحمد مثنى حسن وفريق Cyber_313 في بطولة Hack The Box Cyber Apocalypse CTF 2026.
              </p>
            </div>
          </>
        )}

        {page === 'privacy' && (
          <>
            <div className="border-b border-[#E5E5E5] dark:border-zinc-800 pb-4 space-y-2">
              <span className="text-xs font-bold text-[#C8102E] inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>الخصوصية والأمان</span>
              </span>
              <h1 className="font-headline font-extrabold text-2xl sm:text-3xl text-[#222222] dark:text-white">
                سياسة الخصوصية وحماية البيانات
              </h1>
            </div>
            <div className="article-prose text-[#222222] dark:text-gray-200 space-y-4">
              <p>
                تحترم مجلة مدار التقنية خصوصية القراء ولا تجمع بيانات تتبع إعلانية عبر أطراف ثالثة. تُستخدم مساحة التخزين المحلية في المتصفح (localStorage) فقط لحفظ تفضيلات القراءة مثل الوضع الداكن، حجم الخط، وإضافات شريط الأخبار العاجلة المحلية.
              </p>
              <p>
                عند التواصل مع غرفة الأخبار عبر نموذج المراسلة، تُستخدم المعلومات المقدمة حصراً للرد على الاستفسارات التحريرية أو البلاغات التقنية.
              </p>
            </div>
          </>
        )}

        {page === 'contact' && (
          <>
            <div className="border-b border-[#E5E5E5] dark:border-zinc-800 pb-4 space-y-2">
              <span className="text-xs font-bold text-[#C8102E] inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4" />
                <span>غرفة الأخبار والمراسلة</span>
              </span>
              <h1 className="font-headline font-extrabold text-2xl sm:text-3xl text-[#222222] dark:text-white">
                اتصل بمدار التقنية
              </h1>
              <p className="text-sm text-[#777777] dark:text-gray-400">
                لإرسال أخبار مسابقات CTF، الإفصاح المسؤول عن الثغرات، أو مقترحات المقالات التحليلية.
              </p>
            </div>

            {sent ? (
              <div className="p-6 rounded-sm bg-[#F3F3F3] dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-700 space-y-3">
                <div className="flex items-center gap-2 text-[#C8102E] font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>تم تسجيل رسالتك بنجاح</span>
                </div>
                <p className="text-sm text-[#222222] dark:text-gray-300">
                  شكراً لتواصلك مع هيئة تحرير مدار التقنية. في النسخة الثابتة الحالية يتم التحقق من النموذج محلياً؛ وعند ربط الخادم سيتم توجيه الرسائل مباشرة إلى بريد غرفة الأخبار.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-4 py-2 text-xs font-bold rounded-sm bg-[#C8102E] text-white"
                >
                  إرسال رسالة أخرى
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 max-w-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#222222] dark:text-gray-200">
                      الاسم الكامل
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="مثال: أحمد مثنى حسن"
                      className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-[#E5E5E5] dark:border-zinc-700 bg-[#F3F3F3] dark:bg-zinc-900 text-[#222222] dark:text-white outline-none focus:border-[#C8102E]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#222222] dark:text-gray-200">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="editor@madartech.example"
                      className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-[#E5E5E5] dark:border-zinc-700 bg-[#F3F3F3] dark:bg-zinc-900 text-[#222222] dark:text-white outline-none focus:border-[#C8102E]"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#222222] dark:text-gray-200">
                    موضوع المراسلة
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-[#E5E5E5] dark:border-zinc-700 bg-[#F3F3F3] dark:bg-zinc-900 text-[#222222] dark:text-white outline-none focus:border-[#C8102E]"
                  >
                    <option value="استفسار تحريري">استفسار تحريري أو مساهمة مقال</option>
                    <option value="تغطية CTF">توثيق مشاركة في مسابقة CTF</option>
                    <option value="إفصاح أمني">بلاغ أو استفسار أمني</option>
                    <option value="شراكات">تعاون مؤسسي وإعلامي</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#222222] dark:text-gray-200">
                    نص الرسالة
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="اكتب تفاصيل الخبر أو الاستفسار..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-[#E5E5E5] dark:border-zinc-700 bg-[#F3F3F3] dark:bg-zinc-900 text-[#222222] dark:text-white outline-none focus:border-[#C8102E]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-sm bg-[#C8102E] hover:bg-[#A30D26] text-white text-sm font-bold transition-colors"
                >
                  إرسال إلى هيئة التحرير
                </button>
              </form>
            )}
          </>
        )}

        {page === 'architecture' && (
          <>
            <div className="border-b border-[#E5E5E5] dark:border-zinc-800 pb-4 space-y-2">
              <span className="text-xs font-bold text-[#C8102E] inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                <span>الشفافية الهندسية</span>
              </span>
              <h1 className="font-headline font-extrabold text-2xl sm:text-3xl text-[#222222] dark:text-white">
                البنية التقنية وخطة التطوير المستقبلية
              </h1>
            </div>
            <div className="article-prose text-[#222222] dark:text-gray-200 space-y-4">
              <p>
                تعمل البوابة حالياً كتطبيق ويب ثابت عالي السرعة مبني بتقنية <strong>React + TypeScript + Vite + Tailwind CSS</strong> وجاهز للنشر الفوري على Vercel دون الحاجة لخادم قواعد بيانات، مع حفظ تفضيلات القراءة (الوضع الداكن، حجم الخط، وإدارة الأخبار العاجلة) محلياً عبر المتصفح.
              </p>
              <h2 className="font-headline text-lg font-bold">بنية قابلة للتوسع إلى نظام إدارة أخبار متكامل (CMS):</h2>
              <ul className="list-disc pr-6 space-y-2 text-sm sm:text-base">
                <li>
                  <strong>طبقة المحتوى (Headless CMS):</strong> استبدال ملف البيانات المحلي بواجهة برمجية من Strapi أو Sanity أو قاعدة بيانات PostgreSQL مع لوحة تحرير وصلاحيات للصحفيين.
                </li>
                <li>
                  <strong>محرك البحث والفهرسة:</strong> ربط البحث بخدمة Meilisearch أو Algolia مع توليد ملفات sitemap.xml وخلاصات RSS 2.0 ديناميكية عند النشر.
                </li>
                <li>
                  <strong>الوسوم المسبقة (SSR / ISR):</strong> الترقية لاحقاً إلى Next.js App Router لضمان تصيير وسوم Open Graph وSchema.org على الخادم لكل رابط مقال عند مشاركته في المنصات الاجتماعية.
                </li>
              </ul>
            </div>
          </>
        )}

        <div className="pt-4 border-t border-[#E5E5E5] dark:border-zinc-800">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="text-xs font-bold text-[#C8102E] hover:underline"
          >
            العودة إلى الصفحة الرئيسية
          </button>
        </div>
      </div>
    </div>
  );
};
