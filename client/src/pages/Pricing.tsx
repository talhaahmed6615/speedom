import { useQuery } from "@tanstack/react-query";
import { Check, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useEffect } from "react";

interface Plan {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  features: string[];
  popular: boolean;
  ctaText: string;
  ctaUrl: string;
}

const Pricing = () => {
  const { data: plans, isLoading } = useQuery<Plan[]>({
    queryKey: ['/api/plans'],
  });

  useEffect(() => {
    document.title = "Pricing — Speedom Studio";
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
                Transparent <span className="text-gradient">Pricing</span> That Scales
              </h1>
              <p className="text-xl text-text-secondary leading-relaxed">
                Every business is unique. That's why we create custom packages tailored to your specific goals, budget, and growth stage. No hidden fees, no long-term contracts.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            {isLoading ? (
              <div className="grid lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-surface-100 rounded-2xl p-8 border border-white/10 animate-pulse">
                    <div className="h-6 bg-surface-200 rounded mb-4"></div>
                    <div className="h-4 bg-surface-200 rounded mb-8"></div>
                    <div className="space-y-3 mb-8">
                      {[1, 2, 3, 4, 5].map((j) => (
                        <div key={j} className="h-4 bg-surface-200 rounded"></div>
                      ))}
                    </div>
                    <div className="h-12 bg-surface-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-8">
                {plans?.map((plan) => (
                  <div 
                    key={plan.id}
                    className={`relative bg-surface-100 rounded-2xl p-8 border transition-all duration-300 hover:scale-105 ${
                      plan.popular 
                        ? 'border-primary shadow-2xl shadow-primary/20' 
                        : 'border-white/10 hover:border-primary/30'
                    }`}
                    data-testid={`plan-card-${plan.id}`}
                  >
                    {plan.popular && (
                      <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-black">
                        Most Popular
                      </Badge>
                    )}
                    
                    <div className="text-center mb-8">
                      <h3 className="font-space-grotesk font-bold text-2xl mb-2">{plan.name}</h3>
                      <p className="text-primary font-medium mb-4">{plan.subtitle}</p>
                      <p className="text-text-secondary leading-relaxed">{plan.description}</p>
                    </div>
                    
                    <div className="space-y-4 mb-8">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-text-secondary">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Link href={plan.ctaUrl} data-testid={`button-${plan.id}`}>
                      <Button 
                        className={`w-full py-4 rounded-xl font-medium text-lg transition-all transform hover:scale-105 ${
                          plan.popular
                            ? 'bg-primary text-black hover:bg-primary/90'
                            : 'bg-white/10 text-text-primary hover:bg-white/20'
                        }`}
                      >
                        {plan.ctaText}
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom">
            <h2 className="font-space-grotesk font-bold text-4xl text-center mb-16">
              Pricing Questions?
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">How do you determine pricing?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    Our pricing is based on your specific needs, content volume, platform requirements, and business goals. We analyze your current situation and create a custom package that delivers maximum ROI.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">Do you require long-term contracts?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    No long-term contracts required. We work on a month-to-month basis because we believe our results should speak for themselves. Most clients stay because they love the growth we deliver.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">What's included in content production?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    Complete end-to-end production including strategy, scripting, filming guidance, professional editing, thumbnails, captions, hashtags, and optimized publishing across all platforms.
                  </p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">Can I upgrade or downgrade my plan?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    Absolutely. As your business grows, we can scale our services up or down. We'll adjust your package based on performance data and changing business needs.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">Do you work with international clients?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    Yes, we work with clients globally. Our team is experienced in creating content for different markets, time zones, and cultural contexts while maintaining consistent quality.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">What if I'm not satisfied with the results?</h3>
                  <p className="text-text-secondary leading-relaxed">
                    We're confident in our process, but if you're not seeing results within the first 60 days, we'll work with you to adjust the strategy or part ways amicably.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom text-center">
            <h2 className="font-space-grotesk font-bold text-4xl mb-6">
              Ready to Discuss Your Project?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
              Every business is different. Let's create a custom package that fits your budget and delivers the results you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" data-testid="link-contact-pricing">
                <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
                  Get Custom Quote
                </Button>
              </Link>
              <a 
                href="https://wa.me/923000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="link-whatsapp-pricing"
              >
                <Button 
                  variant="outline"
                  className="border-2 border-white/20 text-text-primary px-8 py-4 rounded-2xl font-medium text-lg hover:bg-white/5 transition-all transform hover:scale-105"
                >
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Pricing;
