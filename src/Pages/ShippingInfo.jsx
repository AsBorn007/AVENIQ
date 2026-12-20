import { Truck, Clock, Globe, ShieldCheck, PackageCheck, CreditCard } from "lucide-react";
import WrapperContainerComponet from "../Components/WrapperContainer/WrapperContainerComponet";


const ShippingInfo = () => {
  return (
    <div className="bg-background min-h-screen pb-20 font-sans text-text-primary">
      
      {/* 1. TOP BANNER */}
      <div className="bg-gradient-to-r from-brand to-brand-dark text-white py-16 px-4">
        <WrapperContainerComponet>
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <Truck size={32} className="text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Shipping Information</h1>
            <p className="text-soft-purple text-lg">
              Everything you need to know about how we deliver your orders safely and on time.
            </p>
          </div>
        </WrapperContainerComponet>
      </div>

      <WrapperContainerComponet>
        
        {/* 2. SHIPPING OPTIONS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-8 relative z-10">
          
          {/* Card 1: Standard Shipping */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-border hover:-translate-y-1 transition-transform duration-300">
            <div className="w-14 h-14 bg-lavender rounded-xl flex items-center justify-center mb-6">
              <Truck className="text-brand" size={28} />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Standard Shipping</h3>
            <p className="text-text-secondary mb-4 text-sm">Our most popular and economical option.</p>
            <div className="flex justify-between items-center border-t border-border pt-4 mt-4">
              <span className="text-text-muted text-sm">Delivery Time</span>
              <span className="font-semibold text-text-primary">3-5 Business Days</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-text-muted text-sm">Cost</span>
              <span className="font-semibold text-success">Free over $50</span>
            </div>
          </div>

          {/* Card 2: Express Shipping */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-brand relative hover:-translate-y-1 transition-transform duration-300">
            {/* Popular Badge */}
            <div className="absolute top-0 right-8 transform -translate-y-1/2">
              <span className="bg-brand text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Fastest
              </span>
            </div>
            <div className="w-14 h-14 bg-soft-purple rounded-xl flex items-center justify-center mb-6">
              <Clock className="text-brand-dark" size={28} />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Express Shipping</h3>
            <p className="text-text-secondary mb-4 text-sm">Need it urgently? We've got you covered.</p>
            <div className="flex justify-between items-center border-t border-border pt-4 mt-4">
              <span className="text-text-muted text-sm">Delivery Time</span>
              <span className="font-semibold text-text-primary">1-2 Business Days</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-text-muted text-sm">Cost</span>
              <span className="font-semibold text-text-primary">$12.99</span>
            </div>
          </div>

          {/* Card 3: International Shipping */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-border hover:-translate-y-1 transition-transform duration-300">
            <div className="w-14 h-14 bg-lavender rounded-xl flex items-center justify-center mb-6">
              <Globe className="text-brand" size={28} />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">International Shipping</h3>
            <p className="text-text-secondary mb-4 text-sm">We deliver to over 50 countries worldwide.</p>
            <div className="flex justify-between items-center border-t border-border pt-4 mt-4">
              <span className="text-text-muted text-sm">Delivery Time</span>
              <span className="font-semibold text-text-primary">7-14 Business Days</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-text-muted text-sm">Cost</span>
              <span className="font-semibold text-text-primary">Calculated at checkout</span>
            </div>
          </div>
        </div>

        {/* 3. HOW IT WORKS (Process) */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How Your Order Reaches You</h2>
          
          <div className="flex flex-col md:flex-row gap-8 justify-between relative">
            {/* Step 1 */}
            <div className="flex-1 text-center relative z-10">
              <div className="w-16 h-16 mx-auto bg-white border-2 border-brand rounded-full flex items-center justify-center mb-4 shadow-sm">
                <CreditCard className="text-brand" size={24} />
              </div>
              <h4 className="font-bold text-text-primary mb-2">1. Order Placed</h4>
              <p className="text-text-secondary text-sm">You place your order and receive a confirmation email.</p>
            </div>

            {/* Step 2 */}
            <div className="flex-1 text-center relative z-10">
              <div className="w-16 h-16 mx-auto bg-white border-2 border-brand rounded-full flex items-center justify-center mb-4 shadow-sm">
                <PackageCheck className="text-brand" size={24} />
              </div>
              <h4 className="font-bold text-text-primary mb-2">2. Packed & Shipped</h4>
              <p className="text-text-secondary text-sm">We carefully pack your items and hand them to the carrier.</p>
            </div>

            {/* Step 3 */}
            <div className="flex-1 text-center relative z-10">
              <div className="w-16 h-16 mx-auto bg-white border-2 border-brand rounded-full flex items-center justify-center mb-4 shadow-sm">
                <Truck className="text-brand" size={24} />
              </div>
              <h4 className="font-bold text-text-primary mb-2">3. In Transit</h4>
              <p className="text-text-secondary text-sm">Track your package in real-time using the tracking link.</p>
            </div>

            {/* Step 4 */}
            <div className="flex-1 text-center relative z-10">
              <div className="w-16 h-16 mx-auto bg-white border-2 border-brand rounded-full flex items-center justify-center mb-4 shadow-sm">
                <ShieldCheck className="text-brand" size={24} />
              </div>
              <h4 className="font-bold text-text-primary mb-2">4. Delivered</h4>
              <p className="text-text-secondary text-sm">Your order arrives safely at your doorstep.</p>
            </div>
          </div>
        </div>

        {/* 4. IMPORTANT NOTES SECTION */}
        <div className="mt-20 bg-lavender rounded-2xl p-8 md:p-12 border border-brand/10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="bg-white p-4 rounded-full shadow-sm">
              <ShieldCheck size={32} className="text-brand" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Important Shipping Notes</h3>
              <ul className="list-disc list-inside text-text-secondary space-y-2 text-sm md:text-base">
                <li>Orders placed before <strong>2 PM EST</strong> are processed the same business day.</li>
                <li>We do not ship on weekends or major holidays.</li>
                <li>International customers are responsible for any customs or import duties.</li>
                <li>If your package is lost or damaged, please contact us within 48 hours of expected delivery.</li>
              </ul>
            </div>
          </div>
        </div>

      </WrapperContainerComponet>
    </div>
  );
};

export default ShippingInfo;