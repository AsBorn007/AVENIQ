import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import WrapperContainerComponet from "../Components/WrapperContainer/WrapperContainerComponet";

// 1. ZOD VALIDATION SCHEMA
const contactSchema = z.object({
  from_name: z.string().min(2, "Name must be at least 2 characters"),
  from_email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const Contact = () => {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState(null);

  // 2. REACT HOOK FORM SETUP
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  // 3. SUBMIT FUNCTION
  const onSubmit = (data) => {
    setIsSubmitting(true);
    setApiError(null);
    setIsSuccess(false);

    // EmailJS ko form ki jagah data pass kar rahe hain
    // Note: Yahan 'YOUR_SERVICE_ID' etc. aapko apni keys se replace karni hain
    emailjs
      .send(
        'Contact_email', 
        'template_drcmn2k', 
        {
          from_name: data.from_name,
          from_email: data.from_email,
          subject: data.subject,
          message: data.message,
        }, 
        'PE7c-Fgldo_3jRhg2'
      )
      .then(
        (result) => {
          setIsSuccess(true);
          reset(); // RHF ka reset function form clear karta hai
          setIsSubmitting(false);
        },
        (error) => {
          setApiError("Failed to send message. Please try again later.");
          setIsSubmitting(false);
        }
      );
  };

  return (
    <div className="bg-background min-h-screen font-sans text-text-primary py-16">
      <WrapperContainerComponet>
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-text-secondary text-lg">
            Have a question about our products or your order? We're here to help!
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-5xl mx-auto">
          
          {/* LEFT SIDE: Contact Info (Same as before) */}
          <div className="w-full lg:w-1/3 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
              <div className="bg-lavender p-3 rounded-full shrink-0">
                <Mail className="text-brand" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-text-primary mb-1">Email Us</h3>
                <p className="text-text-muted text-sm mb-2">We reply within 24 hours.</p>
                <a href="mailto:support@aveniq.com" className="text-brand font-medium hover:underline">support@aveniq.com</a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
              <div className="bg-lavender p-3 rounded-full shrink-0">
                <Phone className="text-brand" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-text-primary mb-1">Call Us</h3>
                <p className="text-text-muted text-sm mb-2">Mon-Fri from 9am to 6pm EST.</p>
                <a href="tel:1-800-123-4567" className="text-brand font-medium hover:underline">1-800-123-4567</a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
              <div className="bg-lavender p-3 rounded-full shrink-0">
                <MapPin className="text-brand" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-text-primary mb-1">Visit Us</h3>
                <p className="text-text-muted text-sm">123 Commerce St, Suite 400<br />New York, NY 10001</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Contact Form */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white p-8 md:p-10 rounded-3xl border border-border shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-lavender rounded-bl-full -z-10"></div>

              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

              {/* API Success/Error Messages */}
              {isSuccess && (
                <div className="bg-success/10 border border-success text-success p-4 rounded-xl mb-6 flex items-center gap-3">
                  <CheckCircle size={20} />
                  <p className="text-sm font-medium">Message sent successfully!</p>
                </div>
              )}
              {apiError && (
                <div className="bg-danger/10 border border-danger text-danger p-4 rounded-xl mb-6 flex items-center gap-3">
                  <AlertCircle size={20} />
                  <p className="text-sm font-medium">{apiError}</p>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name Field */}
                  <div>
                    <label className="block text-sm font-semibold text-text-secondary mb-2">Full Name</label>
                    <input 
                      type="text" 
                      {...register("from_name")} // RHF register
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 rounded-xl border outline-none transition-all bg-background ${
                        errors.from_name ? 'border-danger focus:ring-danger/20' : 'border-border focus:border-brand focus:ring-brand/20'
                      }`}
                    />
                    {/* Zod Error Message */}
                    {errors.from_name && <p className="text-danger text-xs mt-1">{errors.from_name.message}</p>}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-sm font-semibold text-text-secondary mb-2">Email Address</label>
                    <input 
                      type="email" 
                      {...register("from_email")} // RHF register
                      placeholder="john@example.com"
                      className={`w-full px-4 py-3 rounded-xl border outline-none transition-all bg-background ${
                        errors.from_email ? 'border-danger focus:ring-danger/20' : 'border-border focus:border-brand focus:ring-brand/20'
                      }`}
                    />
                    {errors.from_email && <p className="text-danger text-xs mt-1">{errors.from_email.message}</p>}
                  </div>
                </div>

                {/* Subject Field */}
                <div>
                  <label className="block text-sm font-semibold text-text-secondary mb-2">Subject</label>
                  <input 
                    type="text" 
                    {...register("subject")}
                    placeholder="How can we help you?"
                    className={`w-full px-4 py-3 rounded-xl border outline-none transition-all bg-background ${
                      errors.subject ? 'border-danger focus:ring-danger/20' : 'border-border focus:border-brand focus:ring-brand/20'
                    }`}
                  />
                  {errors.subject && <p className="text-danger text-xs mt-1">{errors.subject.message}</p>}
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-sm font-semibold text-text-secondary mb-2">Message</label>
                  <textarea 
                    {...register("message")}
                    rows="5"
                    placeholder="Write your message here..."
                    className={`w-full px-4 py-3 rounded-xl border outline-none transition-all bg-background resize-none ${
                      errors.message ? 'border-danger focus:ring-danger/20' : 'border-border focus:border-brand focus:ring-brand/20'
                    }`}
                  ></textarea>
                  {errors.message && <p className="text-danger text-xs mt-1">{errors.message.message}</p>}
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand hover:bg-brand-dark text-white font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <><Loader2 size={20} className="animate-spin" /> Sending...</>
                  ) : (
                    <>Send Message <Send size={20} /></>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </WrapperContainerComponet>
    </div>
  );
};

export default Contact;