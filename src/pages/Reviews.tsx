export default function Reviews() {
  return (
    <main className="flex-grow pt-32 pb-xl px-gutter max-w-7xl mx-auto w-full relative z-10">
      {/* Header Section */}
      <header className="text-center mb-lg relative">
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none -z-10 opacity-10">
          {/* Decorative Botanical SVG */}
          <svg fill="none" height="200" viewBox="0 0 400 200" width="400" xmlns="http://www.w3.org/2000/svg">
            <path className="text-primary" d="M50 100 Q 150 50 200 100 T 350 100" fill="none" stroke="currentColor" strokeWidth="2"></path>
            <circle className="text-secondary" cx="100" cy="80" fill="currentColor" r="10"></circle>
            <circle className="text-tertiary-container" cx="300" cy="120" fill="currentColor" r="15"></circle>
            <path className="text-primary-container" d="M200 100 C 220 80 250 80 250 100 C 250 120 220 120 200 100 Z" fill="currentColor"></path>
          </svg>
        </div>
        
        <h1 className="font-display-ar text-display-ar text-primary mb-md">ماذا قالت عملاؤنا</h1>
        <p className="font-body-ar text-body-ar text-on-surface-variant max-w-2xl mx-auto">
          تجارب حقيقية تعكس جودة الطبيعة والعناية التي نقدمها في كل قطرة من منتجات بنت السلطان.
        </p>
      </header>
      
      {/* Custom SVG Divider */}
      <div className="flex justify-center mb-lg">
        <svg className="text-primary opacity-60" fill="none" height="24" viewBox="0 0 120 24" width="120" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 12 H40 M80 12 H110" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5"></path>
          <path d="M60 4 C 65 4 65 12 60 12 C 55 12 55 4 60 4 Z" fill="currentColor"></path>
          <path d="M60 20 C 65 20 65 12 60 12 C 55 12 55 20 60 20 Z" fill="currentColor"></path>
          <circle cx="50" cy="12" fill="currentColor" r="2"></circle>
          <circle cx="70" cy="12" fill="currentColor" r="2"></circle>
        </svg>
      </div>
      
      {/* Bento Grid Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {/* Card 1 */}
        <article className="bg-surface-container-high rounded-xl p-md relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500 shadow-sm shadow-primary/5">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-6xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-xs mb-sm text-yellow-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              ))}
            </div>
            <blockquote className="font-body-ar text-body-ar text-on-surface flex-grow mb-md">
              "لم أتوقع أن يكون التأثير بهذا السحر. رائحة الأعشاب الطبيعية تأخذني في رحلة من الاسترخاء العميق بعد يوم طويل. المزيج المتوازن في منتجاتهم لا يعلى عليه."
            </blockquote>
            <div className="flex items-center gap-sm mt-auto border-t border-outline-variant/30 pt-4">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold text-lg">
                ن
              </div>
              <div>
                <cite className="not-italic font-bold text-primary block">نورة العبدالله</cite>
                <span className="font-label-caps text-label-caps text-on-surface-variant block mt-1">مهتمة بالعناية الطبيعية</span>
              </div>
            </div>
          </div>
        </article>
        
        {/* Card 2 */}
        <article className="bg-surface-container-high rounded-xl p-md relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500 shadow-sm shadow-primary/5 lg:col-span-2">
          <div className="absolute bottom-0 left-0 p-4 opacity-10 pointer-events-none transform rotate-180">
            <span className="material-symbols-outlined text-8xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>local_florist</span>
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-sm">
              <div className="flex items-center gap-xs text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <span className="bg-tertiary-container text-on-tertiary-container font-label-caps text-label-caps px-3 py-1 rounded-full">
                مراجعة مميزة
              </span>
            </div>
            <blockquote className="font-body-ar text-body-ar text-on-surface text-lg leading-relaxed flex-grow mb-md">
              "بصفتي صيدلانية، أبحث دائماً عن المكونات الحقيقية الخالية من الإضافات الكيميائية. منتجات بنت السلطان تجسد التراث العربي الأصيل في العناية بالبشرة. النضارة التي لاحظتها منذ الأسبوع الأول مذهلة. التغليف وحده يوحي بالفخامة والاهتمام بأدق التفاصيل."
            </blockquote>
            <div className="flex items-center gap-sm mt-auto border-t border-outline-variant/30 pt-4">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold text-xl">
                س
              </div>
              <div>
                <cite className="not-italic font-bold text-primary block">سارة المحمد</cite>
                <span className="font-label-caps text-label-caps text-on-surface-variant block mt-1">صيدلانية وخبيرة تجميل</span>
              </div>
            </div>
          </div>
        </article>
        
        {/* Card 3 */}
        <article className="bg-surface-container-low rounded-xl p-md relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500 border border-outline-variant/20">
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-xs mb-sm text-yellow-500">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              ))}
              <span className="material-symbols-outlined text-outline-variant" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
            <blockquote className="font-body-ar text-body-ar text-on-surface flex-grow mb-md">
              "الزيوت العطرية ممتازة جداً وثباتها عالي. تمنيت لو كانت هناك أحجام أكبر متوفرة لبعض المنتجات المفضلة لدي."
            </blockquote>
            <div className="flex items-center gap-sm mt-auto pt-4">
              <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container font-bold text-lg">
                م
              </div>
              <div>
                <cite className="not-italic font-bold text-primary block">مريم اليوسف</cite>
                <span className="font-label-caps text-label-caps text-on-surface-variant block mt-1">عميلة مستمرة</span>
              </div>
            </div>
          </div>
        </article>
        
        {/* Card 4 */}
        <article className="bg-surface-container-high rounded-xl p-md relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500 shadow-sm shadow-primary/5">
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-xs mb-sm text-yellow-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              ))}
            </div>
            <blockquote className="font-body-ar text-body-ar text-on-surface flex-grow mb-md">
              "جودة لا تضاهى. مجموعة الاستحمام حولت روتيني اليومي إلى طقس من طقوس المنتجعات الصحية الفاخرة. شكراً لكم."
            </blockquote>
            <div className="flex items-center gap-sm mt-auto pt-4 border-t border-outline-variant/30">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold text-lg">
                ل
              </div>
              <div>
                <cite className="not-italic font-bold text-primary block">ليلى خالد</cite>
              </div>
            </div>
          </div>
        </article>

        {/* Card 5 */}
        <article className="bg-surface-container-high rounded-xl p-md relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500 shadow-sm shadow-primary/5">
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-xs mb-sm text-yellow-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              ))}
            </div>
            <blockquote className="font-body-ar text-body-ar text-on-surface flex-grow mb-md">
              "أحببت التزامهم بالاستدامة واستخدام المكونات العضوية. أشعر بالرضا التام عند استخدام منتجاتهم."
            </blockquote>
            <div className="flex items-center gap-sm mt-auto pt-4 border-t border-outline-variant/30">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold text-lg">
                ف
              </div>
              <div>
                <cite className="not-italic font-bold text-primary block">فاطمة سعيد</cite>
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
