import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Check, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "wouter";
import { useEffect } from "react";

interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  icon: string;
  benefits: string[];
  deliverables: string[];
  process: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const { data: services } = useQuery<Service[]>({
    queryKey: ['/api/services'],
  });

  const service = services?.find(s => s.slug === slug);

  useEffect(() => {
    if (service) {
      document.title = `${service.name} — Speedom Studio`;
    }
  }, [service]);

  if (!service) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="py-20">
          <div className="container-speedom text-center">
            <h1 className="font-space-grotesk font-bold text-4xl mb-6">Service Not Found</h1>
            <p className="text-text-secondary mb-8">The service you're looking for doesn't exist.</p>
            <Link href="/services">
              <Button className="bg-primary text-black px-8 py-4 rounded-2xl">
                View All Services
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="geometric-bg py-20">
          <div className="container-speedom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="text-6xl mb-6">{service.icon}</div>
                <h1 className="font-space-grotesk font-bold text-5xl lg:text-6xl mb-6">
                  {service.name}
                </h1>
                <p className="text-xl text-text-secondary leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact" data-testid="button-get-started">
                    <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
                      Get Started
                    </Button>
                  </Link>
                  <a 
                    href="https://wa.me/923000000000" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    data-testid="button-whatsapp"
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
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                  alt={`${service.name} service visualization`}
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            <h2 className="font-space-grotesk font-bold text-4xl text-center mb-16">
              Key Benefits
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {service.benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4"
                  data-testid={`benefit-${index}`}
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-black" />
                  </div>
                  <p className="text-text-secondary">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Deliverables Section */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="font-space-grotesk font-bold text-4xl mb-8">
                  What You'll Get
                </h2>
                <div className="space-y-4">
                  {service.deliverables.map((deliverable, index) => (
                    <div 
                      key={index}
                      className="flex items-start space-x-4"
                      data-testid={`deliverable-${index}`}
                    >
                      <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mt-1">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <p className="text-text-secondary">{deliverable}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h2 className="font-space-grotesk font-bold text-4xl mb-8">
                  Our Process
                </h2>
                <div className="space-y-6">
                  {service.process.map((step, index) => (
                    <div 
                      key={index}
                      className="flex items-start space-x-4"
                      data-testid={`process-step-${index}`}
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-primary text-black rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <p className="text-text-secondary pt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            <h2 className="font-space-grotesk font-bold text-4xl text-center mb-16">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {service.faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="bg-surface-100 rounded-2xl px-6 border border-white/10"
                    data-testid={`faq-${index}`}
                  >
                    <AccordionTrigger className="text-left font-space-grotesk font-medium text-lg hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-text-secondary leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom text-center">
            <h2 className="font-space-grotesk font-bold text-4xl mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
              Let's discuss how {service.name.toLowerCase()} can drive real results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" data-testid="link-contact-cta">
                <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
                  Contact Us Today
                </Button>
              </Link>
              <Link href="/portfolio" data-testid="link-portfolio-cta">
                <Button 
                  variant="outline"
                  className="border-2 border-white/20 text-text-primary px-8 py-4 rounded-2xl font-medium text-lg hover:bg-white/5 transition-all transform hover:scale-105"
                >
                  View Our Work
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default ServiceDetail;
