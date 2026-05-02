import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-stone-200/50 dark:border-stone-800/50 shadow-sm dark:shadow-none bg-stone-50/80 dark:bg-stone-950/80 backdrop-blur-md">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-4">
          <img 
            alt="بنت السلطان" 
            className="h-12 w-auto hover:scale-105 transition-transform duration-500 cursor-pointer object-contain" 
            src="https://lh3.googleusercontent.com/aida/ADBb0uhQkux_Q3cnUihsj5IOV2ZtM3vGjeUaju22a-M95sivXVGJzk9xrfKbj_Pjy1-nonqDCc6q83NskwvOZZGFoI3tShyfE428940h13wJ9lEhOLoe0ZVhgHcQoYz8E4Yzz9jmtVc-TsLG7_wBw9FeJqn0u_XkjwfBVmuvlxRh1Ge7Nzud0bSUx9eA_WXR0_MmjongnCpN3BjOyRYGjryjQBe6Sd5_5VOlhlUBg1PYz8jp4VWNlBrG7r12paznqL_SWl4Knq3UJzk" 
          />
        </Link>

        {/* Navigation Links (Web) */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink 
            to="/" 
            className={({isActive}) => `transition-colors duration-300 font-serif italic text-lg hover:scale-105 ${isActive ? 'text-emerald-700 dark:text-emerald-400 border-b-2 border-emerald-800 pb-1' : 'text-stone-600 dark:text-stone-400 hover:text-emerald-800'}`}
          >
            الرئيسية
          </NavLink>
          <NavLink 
            to="/products"
            className={({isActive}) => `transition-colors duration-300 font-serif italic text-lg hover:scale-105 ${isActive ? 'text-emerald-700 dark:text-emerald-400 border-b-2 border-emerald-800 pb-1' : 'text-stone-600 dark:text-stone-400 hover:text-emerald-800'}`}
          >
            منتجاتنا
          </NavLink>
          <NavLink 
            to="/reviews"
            className={({isActive}) => `transition-colors duration-300 font-serif italic text-lg hover:scale-105 ${isActive ? 'text-emerald-700 dark:text-emerald-400 border-b-2 border-emerald-800 pb-1' : 'text-stone-600 dark:text-stone-400 hover:text-emerald-800'}`}
          >
            آراء العملاء
          </NavLink>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 text-emerald-900 dark:text-emerald-500">
          <Link to="/checkout" className="hover:scale-105 transition-transform duration-500 p-2" aria-label="Shopping Bag">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>shopping_bag</span>
          </Link>
          <button aria-label="Profile" className="hover:scale-105 transition-transform duration-500 p-2">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>person</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
