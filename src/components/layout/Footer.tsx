import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full border-t border-emerald-100 dark:border-emerald-900/30 bg-stone-100 dark:bg-stone-900 text-emerald-900 dark:text-emerald-500 font-serif text-sm mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 py-16 gap-8 max-w-7xl mx-auto">
        <div className="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-4 md:mb-0 flex items-center">
          <img 
            alt="بنت السلطان" 
            className="h-16 w-auto object-contain" 
            src="https://lh3.googleusercontent.com/aida/ADBb0uhQkux_Q3cnUihsj5IOV2ZtM3vGjeUaju22a-M95sivXVGJzk9xrfKbj_Pjy1-nonqDCc6q83NskwvOZZGFoI3tShyfE428940h13wJ9lEhOLoe0ZVhgHcQoYz8E4Yzz9jmtVc-TsLG7_wBw9FeJqn0u_XkjwfBVmuvlxRh1Ge7Nzud0bSUx9eA_WXR0_MmjongnCpN3BjOyRYGjryjQBe6Sd5_5VOlhlUBg1PYz8jp4VWNlBrG7r12paznqL_SWl4Knq3UJzk" 
          />
        </div>
        
        <div className="flex flex-wrap justify-center gap-6">
          <Link to="#" className="text-stone-500 dark:text-stone-400 hover:text-emerald-600 transition-colors">سياسة الخصوصية</Link>
          <Link to="#" className="text-stone-500 dark:text-stone-400 hover:text-emerald-600 transition-colors">الشروط والأحكام</Link>
          <Link to="#" className="text-stone-500 dark:text-stone-400 hover:text-emerald-600 transition-colors">تواصل معنا</Link>
        </div>

        <div className="text-stone-500 dark:text-stone-400 mt-4 md:mt-0 text-center md:text-right">
          © {new Date().getFullYear()} بنت السلطان. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
