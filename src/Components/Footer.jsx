import { Link } from "react-router-dom";
import WrapperContainerComponet from "./WrapperContainer/WrapperContainerComponet";


const Footer = () => {
  return (
    <footer className="bg-[#1e1b4b] text-white pt-16 pb-8 mt-20">
      <WrapperContainerComponet>
        {/* Top Section - 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1: Brand Info */}
          <div>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-purple-400">A</span>AVENIQ
            </h2>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Your one-stop shop for the latest trends. We provide quality products with a seamless shopping experience.
            </p>
            {/* Social Icons (Placeholder - aap yahan react-icons use kar sakte hain) */}
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">FB</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">IG</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">TW</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">LI</a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-purple-400 transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-purple-400 transition-colors">Shop</Link></li>
              <li><Link to="/about" className="hover:text-purple-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-purple-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Customer Care</h3>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li><Link to="/faq" className="hover:text-purple-400 transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-purple-400 transition-colors">Shipping Info</Link></li>
              <li><Link to="/returns-policy" className="hover:text-purple-400 transition-colors">Return Policy</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-purple-400 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-2 rounded-l-md text-gray-900 focus:outline-none"
              />
              <button 
                type="submit" 
                className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-r-md font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar - Copyright */}
        <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2024 AVENIQ. All rights reserved.
          </p>
          {/* Payment Icons (Placeholder) */}
          <div className="flex gap-3 items-center">
            <span className="text-xs text-gray-400">We accept:</span>
            <div className="flex gap-2">
              <div className="w-8 h-5 bg-gray-300 rounded-sm"></div>
              <div className="w-8 h-5 bg-gray-300 rounded-sm"></div>
              <div className="w-8 h-5 bg-gray-300 rounded-sm"></div>
              <div className="w-8 h-5 bg-gray-300 rounded-sm"></div>
            </div>
          </div>
        </div>
      </WrapperContainerComponet>
    </footer>
  );
};

export default Footer;