import { useState } from "react";
import { ChevronDown, Search, Mail, Phone, MessageCircle, HelpCircle } from "lucide-react";
import WrapperContainerComponet from "../Components/WrapperContainer/WrapperContainerComponet";


const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const faqs = [
    {
      question: "How long does shipping take?",
      answer: "Standard shipping takes 3-5 business days. Express shipping is available for 1-2 day delivery at checkout."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day easy return policy. If you're not satisfied with your purchase, you can return it within 30 days of delivery for a full refund."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship to over 50 countries worldwide. International shipping rates and delivery times vary by location and will be calculated at checkout."
    },
    {
      question: "How can I track my order?",
      answer: "Once your order is shipped, you will receive a tracking number via email. You can also track your order by logging into your account and visiting the 'My Orders' section."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Apple Pay."
    },
    {
      question: "How do I contact customer support?",
      answer: "You can reach our customer support team via email at support@aveniq.com or by calling our toll-free number 1-800-123-4567 between 9 AM and 6 PM EST."
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-background min-h-screen pb-20 font-sans text-text-primary">
      
      {/* 1. TOP HERO BANNER */}
      <div className="bg-gradient-to-r from-brand to-brand-dark text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        
        <WrapperContainerComponet>
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-white/20">
              Support Center
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">How can we help you?</h1>
            <p className="text-soft-purple text-lg mb-8">
              Find answers to your questions or get in touch with our team.
            </p>
            
           
          </div>
        </WrapperContainerComponet>
      </div>

      {/* 2. FAQ SECTION */}
      <WrapperContainerComponet>
        <div className="max-w-3xl mx-auto -mt-8 relative z-20">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-16 border border-border">
            <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
              <HelpCircle className="text-brand" /> Frequently Asked Questions
            </h2>
            
            <div className="flex flex-col gap-4">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, index) => (
                  <div 
                    key={index} 
                    className={`border rounded-xl transition-all duration-300 ${
                      openIndex === index 
                        ? 'border-brand/30 bg-lavender' 
                        : 'border-border bg-white hover:border-brand/30'
                    }`}
                  >
                    <button 
                      onClick={() => toggleFaq(index)}
                      className="w-full flex justify-between items-center p-5 text-left focus:outline-none"
                    >
                      <span className={`font-semibold text-lg ${
                        openIndex === index ? 'text-brand-dark' : 'text-text-primary'
                      }`}>
                        {faq.question}
                      </span>
                      <span className={`transition-transform duration-300 ${
                        openIndex === index ? 'rotate-180 text-brand' : 'text-text-muted'
                      }`}>
                        <ChevronDown size={22} />
                      </span>
                    </button>

                    <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-5 pb-5 text-text-secondary leading-relaxed border-t border-brand/10 pt-4">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-text-muted">
                  No results found for "{searchQuery}". Try a different keyword.
                </div>
              )}
            </div>
          </div>
        </div>
      </WrapperContainerComponet>

      {/* 3. BOTTOM SUPPORT SECTION */}
      <WrapperContainerComponet>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-text-primary mb-3">Still need help?</h2>
          <p className="text-text-secondary">Our support team is here to assist you with any questions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Card 1: Email */}
          <div className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group">
            <div className="w-16 h-16 mx-auto bg-lavender rounded-full flex items-center justify-center mb-6 group-hover:bg-soft-purple transition-colors">
              <Mail className="text-brand" size={28} />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Email Us</h3>
            <p className="text-text-muted mb-4 text-sm">We reply within 24 hours.</p>
            <a href="mailto:support@aveniq.com" className="text-brand font-semibold hover:text-brand-dark transition-colors">
              support@aveniq.com
            </a>
          </div>

          {/* Card 2: Call */}
          <div className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group">
            <div className="w-16 h-16 mx-auto bg-lavender rounded-full flex items-center justify-center mb-6 group-hover:bg-soft-purple transition-colors">
              <Phone className="text-brand" size={28} />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Call Us</h3>
            <p className="text-text-muted mb-4 text-sm">Mon-Fri from 9am to 6pm.</p>
            <a href="tel:1-800-123-4567" className="text-brand font-semibold hover:text-brand-dark transition-colors">
              1-800-123-4567
            </a>
          </div>

          {/* Card 3: Live Chat */}
          <div className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group">
            <div className="w-16 h-16 mx-auto bg-lavender rounded-full flex items-center justify-center mb-6 group-hover:bg-soft-purple transition-colors">
              <MessageCircle className="text-brand" size={28} />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Live Chat</h3>
            <p className="text-text-muted mb-4 text-sm">Available 24/7 for instant help.</p>
            <button className="bg-brand hover:bg-brand-dark text-white px-6 py-2 rounded-lg font-medium transition-colors text-sm shadow-md shadow-brand/20">
              Start Chat
            </button>
          </div>
        </div>
      </WrapperContainerComponet>

    </div>
  );
};

export default Faq;