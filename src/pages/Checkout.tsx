import React, { useState } from 'react';

export default function Checkout() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <main className="flex-grow pt-[132px] pb-lg px-gutter max-w-7xl mx-auto w-full relative">
      {/* Background patterned SVG can be represented as a fixed div or left to global styles, we'll keep it simple */}
      
      {/* Header Section */}
      <div className="mb-lg text-center relative z-10">
        <h1 className="font-display-ar text-display-ar text-primary mb-sm">إتمام الطلب</h1>
        <p className="font-body-ar text-body-ar text-on-surface-variant max-w-2xl mx-auto">
          شاي الياسمين العضوي - مزيج حصري
        </p>
        <div className="w-16 h-px bg-outline-variant mx-auto mt-sm"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter relative z-10">
        {/* Form Section */}
        <div className="lg:col-span-8">
          <div className="bg-surface-container-low rounded-xl p-md shadow-sm border border-outline-variant/30">
            {success ? (
              <div className="bg-primary-container/10 border border-primary/20 rounded-xl p-md text-center py-16">
                <span className="material-symbols-outlined text-6xl text-primary mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                <p className="font-body-ar text-display-ar text-primary mb-2">تم استلام طلبك بنجاح</p>
                <p className="font-body-ar text-body-ar text-on-surface-variant">شكراً لثقتك بمنتجاتنا، سيتواصل معك فريقنا قريباً لتأكيد الطلب.</p>
              </div>
            ) : (
              <form className="space-y-gutter" onSubmit={handleSubmit}>
                {/* Name & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                  <div>
                    <label className="block font-body-ar text-body-ar text-on-surface mb-xs">الاسم الكامل <span className="text-error">*</span></label>
                    <input 
                      required
                      className="w-full bg-surface-container-lowest border-b-2 border-primary border-t-0 border-l-0 border-r-0 focus:ring-0 focus:border-secondary font-body-lg text-body-lg text-on-surface px-0 py-xs transition-colors bg-transparent placeholder-outline" 
                      placeholder="الاسم الكامل" 
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block font-body-ar text-body-ar text-on-surface mb-xs">رقم الهاتف <span className="text-error">*</span></label>
                    <input 
                      required
                      className="w-full bg-surface-container-lowest border-b-2 border-primary border-t-0 border-l-0 border-r-0 focus:ring-0 focus:border-secondary font-body-lg text-body-lg text-on-surface px-0 py-xs transition-colors bg-transparent placeholder-outline" 
                      dir="ltr" 
                      placeholder="رقم الهاتف" 
                      style={{ textAlign: 'right' }} 
                      type="tel"
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block font-body-ar text-body-ar text-on-surface mb-xs">العنوان <span className="text-error">*</span></label>
                  <input 
                    required
                    className="w-full bg-surface-container-lowest border-b-2 border-primary border-t-0 border-l-0 border-r-0 focus:ring-0 focus:border-secondary font-body-lg text-body-lg text-on-surface px-0 py-xs transition-colors bg-transparent placeholder-outline" 
                    placeholder="الشارع، البناية، رقم الشقة" 
                    type="text"
                  />
                </div>

                {/* Governorate & Quantity */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                  <div>
                    <label className="block font-body-ar text-body-ar text-on-surface mb-xs">المحافظة <span className="text-error">*</span></label>
                    <select 
                      required
                      className="w-full bg-surface-container-lowest border-b-2 border-primary border-t-0 border-l-0 border-r-0 focus:ring-0 focus:border-secondary font-body-lg text-body-lg text-on-surface px-0 py-xs transition-colors bg-transparent appearance-none"
                    >
                      <option disabled selected value="">اختر المحافظة</option>
                      <option value="amman">عمان</option>
                      <option value="zarqa">الزرقاء</option>
                      <option value="irbid">إربد</option>
                      <option value="aqaba">العقبة</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-body-ar text-body-ar text-on-surface mb-xs">الكمية <span className="text-error">*</span></label>
                    <input 
                      required
                      className="w-full bg-surface-container-lowest border-b-2 border-primary border-t-0 border-l-0 border-r-0 focus:ring-0 focus:border-secondary font-body-lg text-body-lg text-on-surface px-0 py-xs transition-colors bg-transparent" 
                      min="1" 
                      type="number" 
                      defaultValue="1"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block font-body-ar text-body-ar text-on-surface mb-xs">ملاحظات (اختياري)</label>
                  <textarea 
                    className="w-full bg-surface-container-lowest border-b-2 border-primary border-t-0 border-l-0 border-r-0 focus:ring-0 focus:border-secondary font-body-lg text-body-lg text-on-surface px-0 py-xs transition-colors bg-transparent placeholder-outline resize-none" 
                    placeholder="أي تفاصيل إضافية..." 
                    rows={3}
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-sm">
                  <button 
                    type="submit"
                    className="w-full bg-primary text-on-primary font-body-ar text-body-ar py-sm px-md rounded hover:bg-secondary hover:-translate-y-0.5 transition-all duration-300 shadow-md"
                  >
                    أرسلي طلبك
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Order Summary / Botanical Accents */}
        <div className="lg:col-span-4 space-y-gutter">
          <div className="bg-surface-container-high rounded-xl p-md border border-outline-variant/20 relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 opacity-20 pointer-events-none">
              <img 
                alt="Botanical leaves illustration" 
                className="w-48 h-48 object-cover rounded-full mix-blend-multiply" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCBzjX3BzH5ei1VzmAqk5uf8vxGrWb9K9dpPVTw9jalMCjClM-zaTu0TLFbhIJxXWH0mySBnWr0P9prslUzKFSaO8C0RIQdnJKO_axt7f_vmxQWCy4X53owh4wsw__vgTVMja8OP-rn6-Yt4PEUAPp6E2JBpcinhoaqv9v8tF3bzHi84ObBYubZ5dxeI24TI_rjbv5nbiBLpuQsj1w1DTsynlEhYIFJ1Kimc3DRJYbQwFlGd6G2FjzQpcqG8Jj37Q1AMz-BH1YNQ" 
              />
            </div>
            
            <h3 className="font-display-ar text-body-ar font-bold text-primary mb-sm relative z-10">ملخص الطلب</h3>
            
            <div className="space-y-xs relative z-10">
              <div className="flex justify-between items-center font-body-ar text-body-ar text-on-surface-variant">
                <span>شاي الياسمين العضوي</span>
                <span>25.00 د.أ</span>
              </div>
              <div className="flex justify-between items-center font-body-ar text-body-ar text-on-surface-variant">
                <span>التوصيل</span>
                <span>3.00 د.أ</span>
              </div>
              
              <div className="w-full h-px bg-outline-variant/50 my-sm"></div>
              
              <div className="flex justify-between items-center font-display-ar text-body-ar font-bold text-primary">
                <span>المجموع</span>
                <span>28.00 د.أ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
