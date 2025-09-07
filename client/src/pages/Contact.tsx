import { Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  useEffect(() => {
    document.title = "Contact Us — Speedom Studio";
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="geometric-bg py-20">
          <div className="container-speedom">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="font-space-grotesk font-bold text-5xl lg:text-7xl mb-6">
                Let's Create Something <span className="text-gradient">Amazing</span>
              </h1>
              <p className="text-xl text-text-secondary leading-relaxed">
                Ready to transform your content strategy and accelerate your business growth? We're here to help you dominate your industry with content that converts.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-space-grotesk font-bold text-4xl mb-6">
                    Get in Touch
                  </h2>
                  <p className="text-xl text-text-secondary leading-relaxed">
                    Whether you're a startup looking to make your first viral video or an established business ready to scale your content, we're here to help.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Search className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-space-grotesk font-bold text-lg mb-2">Quick Response</h3>
                      <p className="text-text-secondary">
                        We respond to all inquiries within 24 hours. Usually much faster during business hours.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Search className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-space-grotesk font-bold text-lg mb-2">Free Consultation</h3>
                      <p className="text-text-secondary">
                        Every project starts with a free strategy call to understand your goals and challenges.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Search className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-space-grotesk font-bold text-lg mb-2">Custom Solutions</h3>
                      <p className="text-text-secondary">
                        No cookie-cutter packages. Every strategy is tailored to your specific business needs.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-100 rounded-2xl p-8 border border-white/10">
                  <h3 className="font-space-grotesk font-bold text-xl mb-4">
                    Prefer to Talk Directly?
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Sometimes it's easier to just have a conversation. We're available on WhatsApp for quick questions and immediate support.
                  </p>
                  <a 
                    href="https://wa.me/923000000000" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    data-testid="link-whatsapp-direct"
                  >
                    <Button className="bg-success text-white px-6 py-3 rounded-xl hover:bg-success/90 transition-all transform hover:scale-105">
                      WhatsApp Us Now
                    </Button>
                  </a>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-surface-100 rounded-2xl p-8 border border-white/10">
                <h3 className="font-space-grotesk font-bold text-2xl mb-6 text-center">
                  Tell Us About Your Project
                </h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom">
            <h2 className="font-space-grotesk font-bold text-4xl text-center mb-16">
              Frequently Asked Questions
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
              <div className="space-y-8">
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">How quickly can we get started?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    After our initial consultation call, we can have your first content strategy ready within 5-7 business days. Content production typically starts within 2 weeks.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">Do you work with businesses outside of Pakistan?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    Absolutely! We work with clients globally across different time zones. Our team is experienced in creating content for various markets and cultures.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">What if we're not satisfied with the results?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    We stand behind our work. If you're not seeing measurable results within the first 60 days, we'll adjust our strategy or part ways amicably.
                  </p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">What information do you need from us?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    We'll need access to your current social media accounts, brand guidelines, target audience information, and your business goals. Don't worry, we'll guide you through everything.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">Can you help with existing content?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    Yes! We can audit your existing content, repurpose high-performing pieces, and optimize your current strategy for better results.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">Do you offer training for our team?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    We offer training sessions to help your internal team understand our strategies and maintain content quality as you scale.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Office Info */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom text-center">
            <h2 className="font-space-grotesk font-bold text-4xl mb-6">
              Visit Our Office
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
              Based in the heart of Lahore, Pakistan, but serving clients worldwide. Drop by for a coffee and let's discuss your content strategy in person.
            </p>
            
            <div className="bg-surface-100 rounded-2xl p-8 border border-white/10 max-w-md mx-auto">
              <h3 className="font-space-grotesk font-bold text-xl mb-4">Speedom Studio</h3>
              <div className="space-y-3 text-text-secondary">
                <p>📍 Lahore, Pakistan</p>
                <p>📧 hello@speedomstudio.com</p>
                <p>📞 +92 300 0000000</p>
                <p>🕒 Mon-Fri: 9AM-6PM PKT</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contact;
