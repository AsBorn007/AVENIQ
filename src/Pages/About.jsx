import { Target, Users, Leaf, ArrowRight, Star, Award, TrendingUp, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import WrapperContainerComponet from "../Components/WrapperContainer/WrapperContainerComponet";

const About = () => {
  return (
    <div className="bg-background min-h-screen font-sans text-text-primary">
      
      {/* 1. HERO SECTION */}
      <div className="relative bg-lavender py-20 lg:py-28 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand rounded-full blur-3xl opacity-10 translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand rounded-full blur-3xl opacity-10 -translate-x-1/3 translate-y-1/3"></div>
        
        <WrapperContainerComponet>
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <span className="inline-block bg-white text-brand font-semibold px-4 py-1.5 rounded-full text-sm mb-6 border border-brand/20 shadow-sm">
              About AVENIQ
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Redefining the Way You <span className="text-brand">Shop Online</span>
            </h1>
            <p className="text-text-secondary text-lg md:text-xl leading-relaxed">
              We started AVENIQ with a simple mission: to make premium quality products accessible to everyone, with a seamless and enjoyable shopping experience.
            </p>
          </div>
        </WrapperContainerComponet>
      </div>

      <WrapperContainerComponet>
        
        {/* 2. OUR STORY SECTION */}
        <div className="py-20 flex flex-col lg:flex-row items-center gap-16">
          {/* Left Image (Placeholder) */}
          <div className="w-full lg:w-1/2 relative">
            <div className="aspect-square md:aspect-video lg:aspect-square bg-soft-purple rounded-3xl overflow-hidden relative shadow-lg">
              {/* Yahan aap apni koi real image laga sakte hain */}
              <div className="absolute inset-0 flex items-center justify-center text-brand/30">
                <Star size={120} />
              </div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 md:right-12 bg-white p-6 rounded-2xl shadow-xl border border-border flex items-center gap-4">
              <div className="bg-brand/10 p-3 rounded-full">
                <Award className="text-brand" size={28} />
              </div>
              <div>
                <p className="font-bold text-xl">5+ Years</p>
                <p className="text-text-muted text-sm">Of Excellence</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Founded in 2019, AVENIQ began as a small team of passionate individuals who were tired of the complicated and often frustrating online shopping experiences. We believed that finding great products shouldn't be hard.
              </p>
              <p>
                What started as a tiny operation in a garage has now grown into a global platform serving thousands of happy customers. Our journey has been fueled by one thing: our commitment to you.
              </p>
              <p>
                Today, we curate the finest selection of electronics, fashion, and home goods, ensuring that every item meets our strict quality standards before it reaches your doorstep.
              </p>
            </div>
            <div className="mt-8 flex gap-4">
              <div className="flex items-center gap-2 text-text-primary font-semibold">
                <TrendingUp className="text-brand" size={20} /> Growing Fast
              </div>
              <div className="flex items-center gap-2 text-text-primary font-semibold">
                <Heart className="text-brand" size={20} /> Customer First
              </div>
            </div>
          </div>
        </div>

        {/* 3. OUR VALUES (3 Cards) */}
        <div className="py-20 border-t border-border">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What Drives Us</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">Our core values are the foundation of everything we do. They guide our decisions and shape our culture.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="w-16 h-16 mx-auto bg-lavender rounded-full flex items-center justify-center mb-6">
                <Star className="text-brand" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Uncompromised Quality</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                We carefully vet every product and partner to ensure you only get the best. No compromises.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="w-16 h-16 mx-auto bg-lavender rounded-full flex items-center justify-center mb-6">
                <Users className="text-brand" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Customer Obsession</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Your satisfaction is our top priority. We're not happy until you are 100% happy with your purchase.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="w-16 h-16 mx-auto bg-lavender rounded-full flex items-center justify-center mb-6">
                <Leaf className="text-brand" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Sustainability</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                We are committed to reducing our environmental footprint by using eco-friendly packaging and practices.
              </p>
            </div>
          </div>
        </div>

        {/* 4. STATS SECTION (Banner) */}
        <div className="py-16 bg-brand rounded-3xl text-white my-10 relative overflow-hidden shadow-2xl shadow-brand/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">50K+</p>
              <p className="text-soft-purple text-sm font-medium">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">10K+</p>
              <p className="text-soft-purple text-sm font-medium">Orders Shipped</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">500+</p>
              <p className="text-soft-purple text-sm font-medium">Premium Products</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">4.8</p>
              <div className="flex justify-center gap-1 mb-1">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <p className="text-soft-purple text-sm font-medium">Average Rating</p>
            </div>
          </div>
        </div>

        {/* 5. TEAM SECTION */}
        <div className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Meet the Team</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">The passionate people working behind the scenes to bring AVENIQ to life.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((member) => (
              <div key={member} className="group">
                {/* Image Placeholder */}
                <div className="aspect-square bg-gray-200 rounded-2xl mb-4 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <span className="text-white text-sm font-medium">View Profile</span>
                  </div>
                </div>
                <h4 className="font-bold text-lg text-center">Team Member {member}</h4>
                <p className="text-text-muted text-sm text-center">Co-Founder & CEO</p>
              </div>
            ))}
          </div>
        </div>

        {/* 6. BOTTOM CTA */}
        <div className="py-20 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience AVENIQ?</h2>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto">Join thousands of satisfied customers and discover your new favorite products today.</p>
          <Link to="/shop" className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg shadow-brand/30 hover:shadow-brand/50 hover:-translate-y-1">
            Start Shopping <ArrowRight size={20} />
          </Link>
        </div>

      </WrapperContainerComponet>
    </div>
  );
};

export default About;