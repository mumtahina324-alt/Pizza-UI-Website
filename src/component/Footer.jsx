import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-12 px-8 md:px-18">
      <div className="max-w-6xl mx-auto">
        {/* Main Links Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {/* Product & Explore - Mobile এ পাশাপাশি থাকবে */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Product</h3>
            <ul className="space-y-2 text-[12px]">
              <li>
                <a href="#" className="hover:text-white">
                  Autocapture
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Data Governance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Virtual Events
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Virtual Users
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Behavioral Analytics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Connect
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Explore</h3>
            <ul className="space-y-2 text-[12px]">
              <li>
                <a href="#" className="hover:text-white">
                  Resources
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Documents
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Subscribe - Mobile এ পাশাপাশি থাকবে */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Company</h3>
            <ul className="space-y-2 text-[12px]">
              <li>
                <a href="#" className="hover:text-white">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Partners
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Customers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact us
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Subscribe</h3>
            <div className="flex">
              <input
                type="email"
                className="w-full p-2 rounded-l-md bg-[#e5e7eb] text-black outline-none"
                placeholder="Email address"
              />
              <button className="bg-[#b30000] text-white px-4 py-2 rounded-r-md hover:bg-red-700 transition">
                →
              </button>
            </div>
            <p className="text-xs leading-relaxed mt-4">
              Hello, we are ABC, trying to make an effort to put the right
              people for you to get the best results. Just insight.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <hr className="border-red-600 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <div className="border border-dashed border-gray-600 px-6 py-2 text-orange-400 font-bold">
            Logo
          </div>

          {/* Legal Links */}
          <div className="flex gap-6 text-sm">
            <a href="#" className=" text-orange-400 hover:text-white">
              Terms
            </a>
            <a href="#" className="text-orange-400 hover:text-white">
              Privacy
            </a>
            <a href="#" className="text-orange-400 hover:text-white">
              Cookies
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="#"
              className="p-2 border border-gray-800 rounded-full hover:bg-gray-800 transition text-orange-400"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="p-2 border border-gray-800 rounded-full hover:bg-gray-800 transition text-orange-400"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="p-2 border border-gray-800 rounded-full hover:bg-gray-800 transition text-orange-400"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
