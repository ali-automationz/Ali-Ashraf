import { useState } from 'react';
import { Link } from 'react-router-dom';

const productsData = [
  {
    id: 'feminine-balance',
    title: 'شاي الأنوثة',
    subtitle: 'Feminine Balance Tea',
    tagText: 'توازن - Balance',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxa1rwQAiQY2X-n3nvGVKI7hQIGjtVrEUQrycEEiTOVRhO9BspOCfkxDDcQZtGpmz3Xxk5UqCYjlodq41RJri1xE6f0AfNNN2OOf4l2E6Eq_Lazfx5jln2VKB1LdfpRNbmtsbNNimHZpOBOtUY2V3yX2oF970k0-VtajmL0JQCCpQDW9mulJP--nhggmBQw_0YZO4cx5ediJUeJiqWlnXm4Js7Ni0Ble516ARdyeCHst9H-3ufiA5tZx-t10ViirVql07k1s2TPg',
    benefits: ['يعزز التوازن الهرموني الطبيعي', 'يساعد على الاسترخاء وتقليل التوتر', 'مكونات عضوية 100% مختارة بعناية']
  },
  {
    id: 'calm-glow',
    title: 'مزيج الهدوء',
    subtitle: 'Calm & Glow Blend',
    tagText: 'هدوء - Calm',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbl4fO35gJ5IfPXFdqgXcga2AYbn-wZyHf_BtcXdUQ84d4376tl2S7DZRADDBvJGz6ST2Wd_HuFct9TR_S58-31pv2QXj-JK8t-C2Ry7EH1WG1sQxX-rv_iWFnrPyCye576oCQpThaEIowahlQL_noqJDiNaYmAr2Y-AKEucDelulW2n7JrW5aZ0e2Kygh1Kp1bmIQPWtA2j29hd4Ijl_DbywOZaCtk68Avu1EggUuRvSlkb9YSak21fymYI257LIkJ1IH4n-1Fg',
    benefits: ['يهدئ الأعصاب ويحسن جودة النوم', 'يضفي نضارة وإشراقاً على البشرة', 'غني بمضادات الأكسدة لمحاربة الجذور الحرة']
  },
  {
    id: 'skin-care',
    title: 'شاي العناية',
    subtitle: 'Skin Care Herbal Tea',
    tagText: 'نضارة - Glow',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBn4B_ele559650vGigT00qkgJe7Oe3Q3PrlVIB_MIgd6nnWuPgAU_jC7fek_7_yI_Rrug4ydgfayifAYkr_XYVd-M8_A6xXG8redis_1bYg1ewiCDmvFvJ3PE9YFdlUDNSeFeU3TFG-VUR6zokpcJ5l7QCiu9NhlutUp1r7cR8ujoYFAOUjYF8hrl_B3qRkKv2dSgFzq2wLbfflCxtoVLxDlMpWHCRPPXdehZ9MsKv1E66cobouLMiFahciaHExSsVk1BfZ7Z4ZA',
    benefits: ['ينقي البشرة من الشوائب والسموم', 'يخفف من الالتهابات وحب الشباب', 'يعزز إنتاج الكولاجين لمظهر شاب']
  },
  {
    id: 'energy-vitality',
    title: 'مزيج الطاقة',
    subtitle: 'Energy & Vitality Blend',
    tagText: 'حيوية - Energy',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxY8pmOROneqPPsUETnzVTUDL9VghuqhpCJqot1m3ZP6hJxQWqRQIoHZwBayXUstl1ZLHn-s8GSQy6SrqAC_3Lk2xr2RiTt01roIqE-TsWyN5HGmlbBqygQzBEXMddf06FL0aJzvzCqvKNJ9-aovCKRXOFgKsA2K_pNc8Qz_Qr2eCqU7sVdzrXtzwRp2S9KgkAZxLQhZ3w896qrrc1oDtqNp7s1-BAqJi7lvEQM39ZNRpaLkNtm_FGF_WJxEuS8xhKMaXNgPynkQ',
    benefits: ['يمد الجسم بطاقة طبيعية مستدامة', 'يزيد من التركيز والانتباه الذهني', 'يساهم في حرق الدهون وتنشيط الأيض']
  }
];

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<typeof productsData[0] | null>(null);

  const openPanel = (product: typeof productsData[0]) => {
    setSelectedProduct(product);
  };

  const closePanel = () => {
    setSelectedProduct(null);
  };

  return (
    <main className="flex-grow pt-32 pb-xl px-gutter md:px-lg max-w-7xl mx-auto w-full relative">
      <header className="text-center mb-xl">
        <h1 className="font-display-ar text-display-ar text-primary mb-sm">منتجاتنا</h1>
        <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Our Products</p>
        
        <div className="mt-lg flex justify-center">
          <svg className="text-tertiary-container opacity-50" fill="none" height="24" viewBox="0 0 120 24" width="120" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 12H45M75 12H120M60 4C64.4183 4 68 7.58172 68 12C68 16.4183 64.4183 20 60 20C55.5817 20 52 16.4183 52 12C52 7.58172 55.5817 4 60 4Z" stroke="currentColor" strokeWidth="1.5"></path>
          </svg>
        </div>
      </header>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
        {productsData.map((product, index) => (
          <article 
            key={product.id} 
            className={`group bg-surface-container-low rounded-xl overflow-hidden relative transition-all duration-500 ${index === 3 ? 'md:col-span-2 lg:col-span-3 lg:w-1/3 mx-auto mt-lg' : ''} ${index === 1 ? 'lg:translate-y-8' : ''}`}
          >
            <div className="aspect-[4/5] overflow-hidden relative">
              <img 
                alt={product.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src={product.image}
              />
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
            
            <div className="p-md text-center bg-surface-container-low relative z-10 -mt-8 mx-sm rounded-t-xl">
              <div className="inline-block px-3 py-1 bg-[#A3B18A] text-primary font-label-caps text-label-caps rounded-full mb-4">
                {product.tagText}
              </div>
              <h2 className="font-headline-md text-headline-md text-primary mb-1">{product.title}</h2>
              <p className="font-body-ar text-body-ar text-on-surface-variant mb-6">{product.subtitle}</p>
              
              <button 
                onClick={() => openPanel(product)}
                className="w-full py-3 px-6 border-2 border-secondary text-secondary font-body-ar text-body-ar rounded-lg hover:bg-secondary hover:text-on-secondary transition-all duration-300 relative overflow-hidden group/btn"
              >
                <span className="relative z-10">اعرفي أكثر</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Slide-in Panel */}
      <div 
        className={`fixed inset-y-0 right-0 w-full md:w-[480px] bg-inverse-on-surface z-[100] transform ${selectedProduct ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-500 ease-in-out shadow-[-10px_0_30px_rgba(24,56,26,0.05)] border-l border-outline-variant/30 flex flex-col`}
      >
        <div className="p-6 flex justify-between items-center border-b border-outline-variant/30">
          <h3 className="font-display-ar text-headline-md text-primary">{selectedProduct?.title}</h3>
          <button 
            onClick={closePanel}
            className="text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>
        
        <div className="flex-grow overflow-y-auto p-8 space-y-xl">
          <section>
            <h4 className="font-body-ar text-body-lg font-bold text-primary mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">spa</span>
              الفوائد
            </h4>
            <ul className="space-y-4">
              {selectedProduct?.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-on-tertiary-container mt-1">eco</span>
                  <span className="font-body-ar text-body-ar text-on-surface-variant">{benefit}</span>
                </li>
              ))}
            </ul>
          </section>
          
          <div className="w-full h-px bg-outline-variant/30"></div>
          
          <section>
            <h4 className="font-body-ar text-body-lg font-bold text-primary mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">local_cafe</span>
              طريقة التحضير
            </h4>
            <div className="space-y-6 relative before:absolute before:inset-y-0 before:right-3 before:w-px before:bg-outline-variant/50">
              <div className="flex items-start gap-6 relative z-10">
                <div className="w-7 h-7 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-bold text-sm shrink-0">1</div>
                <p className="font-body-ar text-body-ar text-on-surface-variant pt-0.5">أضيفي ملعقة صغيرة من المزيج لكل كوب.</p>
              </div>
              <div className="flex items-start gap-6 relative z-10">
                <div className="w-7 h-7 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-bold text-sm shrink-0">2</div>
                <p className="font-body-ar text-body-ar text-on-surface-variant pt-0.5">صبي الماء المغلي (90 درجة مئوية).</p>
              </div>
              <div className="flex items-start gap-6 relative z-10">
                <div className="w-7 h-7 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-bold text-sm shrink-0">3</div>
                <p className="font-body-ar text-body-ar text-on-surface-variant pt-0.5">اتركيه ينقع لمدة 5-7 دقائق واستمتعي.</p>
              </div>
            </div>
          </section>
        </div>
        
        <div className="p-6 border-t border-outline-variant/30 bg-surface-bright">
          <Link to="/checkout" className="block w-full py-4 px-6 bg-primary text-on-primary font-body-ar text-body-ar text-center rounded-lg hover:bg-on-primary-fixed-variant transition-all duration-300 transform hover:-translate-y-0.5 shadow-[0_4px_14px_rgba(24,56,26,0.1)]">
            اطلبي الآن
          </Link>
        </div>
      </div>

      {/* Backdrop */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 bg-on-surface/20 backdrop-blur-sm z-[90]" 
          onClick={closePanel}
        />
      )}
    </main>
  );
}
