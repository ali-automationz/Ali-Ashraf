export default function WhatsAppFAB() {
  return (
    <a 
      aria-label="WhatsApp Support" 
      href="#"
      className="bg-emerald-600 dark:bg-emerald-700 text-white font-sans font-medium rounded-full p-4 fixed bottom-8 right-8 z-50 shadow-xl shadow-emerald-900/20 hover:rotate-12 hover:scale-110 transition-all duration-300 flex items-center justify-center cursor-pointer group"
    >
      <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
      <div className="absolute right-full mr-4 bg-emerald-800 text-white px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap text-sm">
        <span className="block font-bold">تواصل معنا</span>
        <span className="block text-xs text-emerald-200">خدمة العملاء</span>
      </div>
    </a>
  );
}
