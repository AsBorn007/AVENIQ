import { ArrowLeft, RefreshCw, CheckCircle2, XCircle, Package, CreditCard, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import WrapperContainerComponet from "../Components/WrapperContainer/WrapperContainerComponet";

const ReturnPolicy = () => {
  return (
    <div className="bg-background min-h-screen pb-20 font-sans text-text-primary">
      
      {/* 1. TOP BANNER */}
      <div className="bg-navy text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <WrapperContainerComponet>
          <div className="max-w-3xl">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-6 transition-colors">
              <ArrowLeft size={16} /> Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Return & Refund Policy</h1>
            <p className="text-gray-300 text-lg">
              We want you to love what you buy. If you're not completely satisfied, we're here to help with easy returns.
            </p>
          </div>
        </WrapperContainerComponet>
      </div>

      <WrapperContainerComponet>
        
        {/* 2. QUICK HIGHLIGHTS (3 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-10 relative z-10">
          <div className="bg-white p-6 rounded-xl shadow-md border border-border flex items-center gap-4">
            <div className="bg-lavender p-3 rounded-full"><RefreshCw className="text-brand" size={24}/></div>
            <div>
              <h4 className="font-bold">30-Day Window</h4>
              <p className="text-sm text-text-muted">Return within 30 days of delivery.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-border flex items-center gap-4">
            <div className="bg-lavender p-3 rounded-full"><CreditCard className="text-brand" size={24}/></div>
            <div>
              <h4 className="font-bold">Full Refund</h4>
              <p className="text-sm text-text-muted">Get your money back quickly.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-border flex items-center gap-4">
            <div className="bg-lavender p-3 rounded-full"><HelpCircle className="text-brand" size={24}/></div>
            <div>
              <h4 className="font-bold">Free Returns</h4>
              <p className="text-sm text-text-muted">No hidden restocking fees.</p>
            </div>
          </div>
        </div>

        {/* 3. HOW TO RETURN (Numbered Steps) */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How to Return an Item</h2>
          <div className="flex flex-col md:flex-row gap-6">
            {/* Step 1 */}
            <div className="flex-1 bg-white p-6 rounded-xl border border-border relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-brand text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">1</div>
              <Package className="text-brand mb-4 mt-2" size={32}/>
              <h4 className="font-bold text-lg mb-2">Initiate Return</h4>
              <p className="text-text-secondary text-sm">Go to your Orders page and click "Return Item" on the product you want to send back.</p>
            </div>
            {/* Step 2 */}
            <div className="flex-1 bg-white p-6 rounded-xl border border-border relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-brand text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">2</div>
              <Package className="text-brand mb-4 mt-2" size={32}/>
              <h4 className="font-bold text-lg mb-2">Pack & Ship</h4>
              <p className="text-text-secondary text-sm">Print the prepaid label we email you, pack the item securely, and drop it at the nearest carrier.</p>
            </div>
            {/* Step 3 */}
            <div className="flex-1 bg-white p-6 rounded-xl border border-border relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-brand text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">3</div>
              <CreditCard className="text-brand mb-4 mt-2" size={32}/>
              <h4 className="font-bold text-lg mb-2">Get Refunded</h4>
              <p className="text-text-secondary text-sm">Once we receive and inspect the item, your refund will be processed within 5-7 business days.</p>
            </div>
          </div>
        </div>

        {/* 4. ELIGIBLE VS NON-ELIGIBLE */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Eligible */}
          <div className="bg-white p-8 rounded-2xl border-t-4 border-success shadow-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><CheckCircle2 className="text-success"/> Eligible for Return</h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-text-secondary"><CheckCircle2 size={18} className="text-success shrink-0"/> Items in original, unused condition</li>
              <li className="flex gap-3 text-sm text-text-secondary"><CheckCircle2 size={18} className="text-success shrink-0"/> Items with all original tags attached</li>
              <li className="flex gap-3 text-sm text-text-secondary"><CheckCircle2 size={18} className="text-success shrink-0"/> Defective or damaged items (report within 48 hours)</li>
              <li className="flex gap-3 text-sm text-text-secondary"><CheckCircle2 size={18} className="text-success shrink-0"/> Wrong item received</li>
            </ul>
          </div>

          {/* Non-Eligible */}
          <div className="bg-white p-8 rounded-2xl border-t-4 border-danger shadow-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><XCircle className="text-danger"/> Non-Returnable</h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-text-secondary"><XCircle size={18} className="text-danger shrink-0"/> Items without original packaging</li>
              <li className="flex gap-3 text-sm text-text-secondary"><XCircle size={18} className="text-danger shrink-0"/> Used, washed, or altered products</li>
              <li className="flex gap-3 text-sm text-text-secondary"><XCircle size={18} className="text-danger shrink-0"/> Intimate apparel or personal care items</li>
              <li className="flex gap-3 text-sm text-text-secondary"><XCircle size={18} className="text-danger shrink-0"/> Gift cards and final sale items</li>
            </ul>
          </div>
        </div>

      </WrapperContainerComponet>
    </div>
  );
};

export default ReturnPolicy;