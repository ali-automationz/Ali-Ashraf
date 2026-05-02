import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="flex-grow pt-24">
      {/* Hero Section */}
      <section className="relative min-h-[921px] flex flex-col items-center justify-center px-margin-safe overflow-hidden">
        {/* Background Texture */}
        <div 
          className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAcSGZsDYUaFBDPmIe0rU9WI6b_LflLtaO63hOutY0-pfO1dCHZz4c6VXHt5pNZMOqyCslbz3PN4bySJP3W0-yo4zY39zjdGakMUFVKiDcI-rF-sXJKi6BV1ZRklTRfGTsySB6OIrjc1n1MlhkJt0w43gl4gM4HU-XjbuCyXNYe3eljduuGhDtUrBufipD3S6HGyNX4KX20q2D1oD264g9V3GGwZ7Kn5aE7b1z8CgYEuyVVBSQSx2xBxzYIrffT0GZa1FcEqiDPbg')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center' 
          }}
        />
        
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto space-y-md">
          {/* Logo Illustration */}
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-surface-container-low flex items-center justify-center mb-lg shadow-sm border border-outline-variant overflow-hidden">
            <img 
              alt="بنت السلطان Logo" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida/ADBb0uhQkux_Q3cnUihsj5IOV2ZtM3vGjeUaju22a-M95sivXVGJzk9xrfKbj_Pjy1-nonqDCc6q83NskwvOZZGFoI3tShyfE428940h13wJ9lEhOLoe0ZVhgHcQoYz8E4Yzz9jmtVc-TsLG7_wBw9FeJqn0u_XkjwfBVmuvlxRh1Ge7Nzud0bSUx9eA_WXR0_MmjongnCpN3BjOyRYGjryjQBe6Sd5_5VOlhlUBg1PYz8jp4VWNlBrG7r12paznqL_SWl4Knq3UJzk" 
            />
          </div>
          
          <h1 className="font-display-ar text-display-ar text-primary">طبيعة تُعيد توازنك</h1>
          <p className="font-headline-md text-headline-md text-on-surface-variant max-w-2xl mt-sm">Premium Botanical Teas for the Modern Woman</p>
          
          <div className="mt-lg pt-md">
            <Link 
              to="/products"
              className="bg-primary text-on-primary font-body-ar text-body-lg px-lg py-sm rounded-full hover:bg-tertiary-container hover:-translate-y-0.5 transition-all duration-300 shadow-sm flex items-center gap-xs group"
            >
              <span>اكتشفي منتجاتنا</span>
              <span className="material-symbols-outlined transition-transform group-hover:-translate-x-1">arrow_left_alt</span>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center text-outline animate-bounce">
          <span className="font-label-caps text-label-caps mb-xs uppercase tracking-widest text-on-surface-variant">Scroll</span>
          <span className="material-symbols-outlined text-on-surface-variant">keyboard_arrow_down</span>
        </div>
      </section>

      {/* Botanical Divider */}
      <div className="w-full h-24 flex justify-center items-center opacity-30 my-md">
        <img 
          className="w-full max-w-2xl object-contain mix-blend-multiply h-full" 
          alt="Botanical Divider" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFwiby915yQx5R4mK52xGt-b54UM6pdQQVUaKosn4msoFJoT15DxuMTVL9Ru0FCv1WOu5ThJsOedBRffQ0FzMDRBHZVc6vtqApxKeflLuq4ieS5BYRm3EAuzThkeNbZ21W_bqQOqX-7W81J417TVcTQclxVT4ry2ySpD7cfE0b0b8lw8HzQBIzQepS9lt59XoYJUjkm1y8YnrKDRMzxpZ18873gHvv0e6WbRIdPgmjJI2uGKkIfpe35ZsMBIPo8NLQbT_aedRzIw" 
        />
      </div>

      {/* Brand Values Section */}
      <section className="py-xl px-margin-safe bg-surface-container-low relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg md:gap-xl">
            {/* Value 1 */}
            <div className="flex flex-col items-center text-center p-md bg-surface-container-lowest rounded-xl hover:shadow-lg transition-shadow duration-500 group border border-surface-dim/50">
              <div className="w-20 h-20 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-sm group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
              </div>
              <h3 className="font-display-ar text-2xl font-bold text-primary mb-xs">Pure Natural</h3>
              <p className="font-body-ar text-body-ar text-on-surface-variant">مكونات عضوية 100٪ مستوحاة من الطبيعة الأم، خالية من أي إضافات صناعية.</p>
            </div>
            
            {/* Value 2 */}
            <div className="flex flex-col items-center text-center p-md bg-surface-container-lowest rounded-xl hover:shadow-lg transition-shadow duration-500 group border border-surface-dim/50">
              <div className="w-20 h-20 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-sm group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
              </div>
              <h3 className="font-display-ar text-2xl font-bold text-primary mb-xs">Feminine Care</h3>
              <p className="font-body-ar text-body-ar text-on-surface-variant">تركيبات مصممة خصيصاً لدعم صحة وتوازن المرأة في كل مراحل حياتها.</p>
            </div>
            
            {/* Value 3 */}
            <div className="flex flex-col items-center text-center p-md bg-surface-container-lowest rounded-xl hover:shadow-lg transition-shadow duration-500 group border border-surface-dim/50">
              <div className="w-20 h-20 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-sm group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_cafe</span>
              </div>
              <h3 className="font-display-ar text-2xl font-bold text-primary mb-xs">Handcrafted Blends</h3>
              <p className="font-body-ar text-body-ar text-on-surface-variant">تُحضر كل خلطة بعناية يدوية فائقة لضمان أعلى مستويات الجودة والنكهة.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
