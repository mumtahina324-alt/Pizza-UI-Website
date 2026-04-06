import { Menu, Search, ShoppingBasket, X } from "lucide-react";
import { useContext, useState } from "react";
import { CartContext } from "../context/index";
import Cart from "./Cart";

const NavBarSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cart } = useContext(CartContext);

  return (
    <nav className="relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* LEFT: Logo */}
          <div className="shrink-0">
            <span className="text-xl font-bold tracking-tighter uppercase text-gray-900">
              Logo
            </span>
          </div>

          {/* CENTER: Desktop Menu & Search (Hidden on Mobile) */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-10">
            <ul className="flex items-center space-x-6 text-sm font-semibold text-gray-600">
              <li>
                <a href="#" className="text-red-600">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Team
                </a>
              </li>
            </ul>

            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="pl-4 pr-10 py-1.5 border border-gray-200 rounded-full text-sm focus:ring-1 focus:ring-gray-300 w-40 lg:w-56"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
          </div>

          {/* RIGHT: Basket & Mobile Toggle */}
          <div className="flex items-center space-x-2">
            {/* Shopping Basket - Always visible */}
            <button
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="relative p-2 text-gray-600 hover:text-black transition"
            >
              <ShoppingBasket className="w-6 h-6" />
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] text-white">
                {cart.length}
              </span>
            </button>

            {/* Mobile Menu Button - Right Side */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex md:hidden items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none transition"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      <div
        className={`${isOpen ? "block" : "hidden"} md:hidden bg-white border-t border-gray-100 absolute w-full z-50 shadow-lg`}
      >
        <div className="px-4 pt-4 pb-6 space-y-3">
          {/* Mobile Search Input */}
          <div className="relative pb-2">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-4 pr-10 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50"
            />
            <Search className="absolute right-3 top-3 text-gray-400 w-4 h-4" />
          </div>

          {/* Mobile Links */}
          <div className="flex flex-col space-y-1 items-center">
            <a href="#" className="px-3 py-2 text-base font-bold text-red-600">
              About
            </a>
            <a
              href="#"
              className="px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-md"
            >
              Features
            </a>
            <a
              href="#"
              className="px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-md"
            >
              Pricing
            </a>
            <a
              href="#"
              className="px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-md"
            >
              Gallery
            </a>
            <a
              href="#"
              className="px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-md"
            >
              Team
            </a>
          </div>
        </div>
      </div>

      {/* CART MODAL */}
      {isCartOpen && <Cart onClose={() => setIsCartOpen(false)} />}
    </nav>
  );
};

export default NavBarSection;
