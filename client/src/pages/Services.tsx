import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  icon: string;
  benefits: string[];
}

const Services = () => {
  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ['/api/services'],
  });

  useEffect(() => {
    document.title = "Services — Speedom Studio";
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
                Services That <span className="text-gradient">Scale</span> Your Business
              </h1>
              <p className="text-xl text-text-secondary leading-relaxed">
                From viral social media content to lightning-fast websites, we provide end-to-end solutions that turn your online presence into a revenue-generating machine.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="bg-surface-100 rounded-2xl p-8 border border-white/10 animate-pulse">
                    <div className="w-16 h-16 bg-surface-200 rounded-2xl mb-6"></div>
                    <div className="h-6 bg-surface-200 rounded mb-4"></div>
                    <div className="h-16 bg-surface-200 rounded mb-6"></div>
                    <div className="h-4 bg-surface-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services?.map((service) => (
                  <div 
                    key={service.id}
                    className="bg-surface-100 rounded-2xl p-8 border border-white/10 hover:border-primary/30 transition-all duration-300 group"
                    data-testid={`service-card-${service.slug}`}
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:scale-105 transition-transform">
                      {service.icon}
                    </div>
                    <h3 className="font-space-grotesk font-bold text-xl mb-4">{service.name}</h3>
                    <p className="text-text-secondary leading-relaxed mb-6">
                      {service.shortDescription}
                    </p>
                    <ul className="space-y-2 mb-8">
                      {service.benefits.slice(0, 3).map((benefit, index) => (
                        <li key={index} className="text-sm text-text-secondary flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/services/${service.slug}`} data-testid={`link-${service.slug}`}>
                      <Button 
                        variant="outline" 
                        className="w-full border-primary/20 text-primary hover:bg-primary/10 rounded-xl group"
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom text-center">
            <h2 className="font-space-grotesk font-bold text-4xl mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
              Let's discuss which services are right for your business and create a custom strategy that drives results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" data-testid="link-contact-cta">
                <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
                  Get Started Today
                </Button>
              </Link>
              <a 
                href="https://wa.me/923000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="link-whatsapp-cta"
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

export default Services;
