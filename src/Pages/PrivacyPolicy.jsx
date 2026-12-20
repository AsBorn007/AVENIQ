import { Shield, Lock, Eye, FileText, Mail, Cookie } from "lucide-react";
import WrapperContainerComponet from "../Components/WrapperContainer/WrapperContainerComponet";

const PrivacyPolicy = () => {
  return (
    <div className="bg-white min-h-screen pb-20 font-sans text-text-primary">
      
      {/* Top Header */}
      <div className="bg-lavender py-12 border-b border-border">
        <WrapperContainerComponet>
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 flex items-center gap-3">
              <Shield className="text-brand" size={36}/> Privacy Policy
            </h1>
            <p className="text-text-muted">Last updated: October 24, 2024</p>
          </div>
        </WrapperContainerComponet>
      </div>

      <WrapperContainerComponet>
        <div className="max-w-5xl mx-auto mt-12 flex flex-col md:flex-row gap-12">
          
          {/* LEFT SIDEBAR (Table of Contents) */}
          <div className="w-full md:w-1/4">
            <div className="sticky top-24 bg-gray-50 p-6 rounded-xl border border-border">
              <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-text-muted">Contents</h3>
              <ul className="space-y-3 text-sm font-medium">
                <li><a href="#info-collect" className="text-text-secondary hover:text-brand transition-colors">1. Information We Collect</a></li>
                <li><a href="#how-use" className="text-text-secondary hover:text-brand transition-colors">2. How We Use It</a></li>
                <li><a href="#sharing" className="text-text-secondary hover:text-brand transition-colors">3. Sharing Your Info</a></li>
                <li><a href="#cookies" className="text-text-secondary hover:text-brand transition-colors">4. Cookies</a></li>
                <li><a href="#security" className="text-text-secondary hover:text-brand transition-colors">5. Data Security</a></li>
                <li><a href="#rights" className="text-text-secondary hover:text-brand transition-colors">6. Your Rights</a></li>
                <li><a href="#contact" className="text-text-secondary hover:text-brand transition-colors">7. Contact Us</a></li>
              </ul>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full md:w-3/4 space-y-12">
            
            {/* Intro */}
            <p className="text-text-secondary leading-relaxed">
              At AVENIQ, we take your privacy seriously. This policy explains what information we collect, how we use it, and what rights you have over your data. By using our website, you agree to the terms outlined below.
            </p>

            {/* Section 1 */}
            <section id="info-collect" className="scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FileText className="text-brand" size={24}/> 1. Information We Collect</h2>
              <div className="space-y-4 text-text-secondary">
                <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or contact customer support.</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Personal Data:</strong> Name, email address, shipping address, phone number.</li>
                  <li><strong>Payment Data:</strong> Credit card details (processed securely by our payment partners; we do not store full card numbers).</li>
                  <li><strong>Device Data:</strong> IP address, browser type, operating system, and browsing behavior on our site.</li>
                </ul>
              </div>
            </section>

            {/* Section 2 */}
            <section id="how-use" className="scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Eye className="text-brand" size={24}/> 2. How We Use Your Information</h2>
              <p className="text-text-secondary mb-4">We use the collected information for the following purposes:</p>
              <ul className="list-disc pl-5 space-y-2 text-text-secondary">
                <li>To process and fulfill your orders, including shipping and payment processing.</li>
                <li>To communicate with you about your order status, updates, and promotions.</li>
                <li>To improve our website, products, and customer experience.</li>
                <li>To prevent fraud and ensure the security of our platform.</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section id="sharing" className="scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Shield className="text-brand" size={24}/> 3. Sharing Your Information</h2>
              <p className="text-text-secondary">
                We do not sell your personal information. We may share your data with trusted third parties who assist us in operating our website, conducting our business, or servicing you (e.g., shipping carriers, payment processors). These parties agree to keep this information confidential.
              </p>
            </section>

            {/* Section 4 */}
            <section id="cookies" className="scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Cookie className="text-brand" size={24}/> 4. Cookies and Tracking</h2>
              <p className="text-text-secondary">
                We use cookies to enhance your browsing experience, remember your preferences, and analyze site traffic. You can choose to disable cookies through your browser settings, but this may affect certain features of the site.
              </p>
            </section>

            {/* Section 5 */}
            <section id="security" className="scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Lock className="text-brand" size={24}/> 5. Data Security</h2>
              <p className="text-text-secondary">
                We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the Internet is 100% secure. While we strive to protect your data, we cannot guarantee its absolute security.
              </p>
            </section>

            {/* Section 6 */}
            <section id="rights" className="scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
              <p className="text-text-secondary">
                Depending on your location, you may have the right to access, correct, or delete your personal data. You can manage your account information by logging into your profile or by contacting us directly.
              </p>
            </section>

            {/* Section 7 */}
            <section id="contact" className="scroll-mt-24 bg-lavender p-6 rounded-xl border border-brand/20">
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2"><Mail className="text-brand" size={24}/> 7. Contact Us</h2>
              <p className="text-text-secondary mb-4">If you have any questions about this Privacy Policy, please contact us at:</p>
              <p className="font-semibold">Email: <a href="mailto:privacy@aveniq.com" className="text-brand hover:underline">privacy@aveniq.com</a></p>
              <p className="font-semibold">Address: 123 Commerce St, Suite 400, New York, NY 10001</p>
            </section>

          </div>
        </div>
      </WrapperContainerComponet>
    </div>
  );
};

export default PrivacyPolicy;