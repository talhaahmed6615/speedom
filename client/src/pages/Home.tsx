import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ShortsGallery from "@/components/ShortsGallery";
import ProblemsSection from "@/components/ProblemsSection";
import WhySpeedom from "@/components/WhySpeedom";
import Roadmap from "@/components/Roadmap";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import { useEffect } from "react";

const Home = () => {
  useEffect(() => {
    // Set page title and meta description
    document.title = "Speedom Studio — Content That Moves Businesses Faster";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'End-to-end social media content, ads, and lightning-fast websites. Speedom Studio plans, produces, and scales content across YouTube, TikTok, Instagram, and Facebook—plus web development, SEO, and analytics.');
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <Hero />
        <ShortsGallery />
        <ProblemsSection />
        <WhySpeedom />
        <Roadmap />
        <Testimonials />
        
        {/* Contact Section */}
        <section id="contact" className="py-20 bg-surface-100">
          <div className="container-speedom">
            <div className="text-center mb-16">
              <h2 className="font-space-grotesk font-bold text-4xl lg:text-5xl mb-6">
                Ready to <span className="text-primary">Dominate</span> Your Industry?
              </h2>
              <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                Let's create a content strategy that turns your audience into paying customers
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
