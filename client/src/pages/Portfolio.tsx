import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Play } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useEffect } from "react";

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  image: string;
  videoUrl?: string;
  tags: string[];
  featured: boolean;
}

const Portfolio = () => {
  const { data: caseStudies, isLoading } = useQuery<CaseStudy[]>({
    queryKey: ['/api/case-studies'],
  });

  useEffect(() => {
    document.title = "Portfolio — Speedom Studio";
  }, []);

  const featuredCases = caseStudies?.filter(c => c.featured) || [];
  const otherCases = caseStudies?.filter(c => !c.featured) || [];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="geometric-bg py-20">
          <div className="container-speedom">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="font-space-grotesk font-bold text-5xl lg:text-7xl mb-6">
                Portfolio That <span className="text-gradient">Speaks</span> Results
              </h1>
              <p className="text-xl text-text-secondary leading-relaxed">
                Real case studies from real clients. See how we've transformed businesses across industries with data-driven content strategies and lightning-fast websites.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-surface-200">
          <div className="container-speedom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="font-space-grotesk font-bold text-3xl lg:text-4xl text-primary mb-2">50+</div>
                <div className="text-text-secondary">Happy Clients</div>
              </div>
              <div>
                <div className="font-space-grotesk font-bold text-3xl lg:text-4xl text-primary mb-2">683M+</div>
                <div className="text-text-secondary">Views Generated</div>
              </div>
              <div>
                <div className="font-space-grotesk font-bold text-3xl lg:text-4xl text-primary mb-2">$3.4M+</div>
                <div className="text-text-secondary">Revenue Tracked</div>
              </div>
              <div>
                <div className="font-space-grotesk font-bold text-3xl lg:text-4xl text-primary mb-2">247%</div>
                <div className="text-text-secondary">Avg. Growth</div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Cases */}
        {featuredCases.length > 0 && (
          <section className="py-20 bg-surface-100">
            <div className="container-speedom">
              <h2 className="font-space-grotesk font-bold text-4xl text-center mb-16">
                Featured Success Stories
              </h2>
              
              <div className="space-y-20">
                {featuredCases.map((caseStudy, index) => (
                  <div 
                    key={caseStudy.id}
                    className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
                    data-testid={`featured-case-${caseStudy.id}`}
                  >
                    <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                      <div className="space-y-6">
                        <div className="flex items-center space-x-3">
                          <Badge variant="secondary" className="bg-primary/10 text-primary">
                            {caseStudy.category}
                          </Badge>
                          <span className="text-text-secondary">• {caseStudy.client}</span>
                        </div>
                        
                        <h3 className="font-space-grotesk font-bold text-3xl lg:text-4xl">
                          {caseStudy.title}
                        </h3>
                        
                        <p className="text-text-secondary leading-relaxed text-lg">
                          {caseStudy.description}
                        </p>
                        
                        <div className="space-y-4">
                          <h4 className="font-space-grotesk font-bold text-xl">Results</h4>
                          <ul className="space-y-2">
                            {caseStudy.results.map((result, idx) => (
                              <li key={idx} className="flex items-center space-x-3">
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                                <span className="text-text-secondary">{result}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {caseStudy.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="border-white/20 text-text-secondary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className={`relative group ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                      <img 
                        src={caseStudy.image}
                        alt={`${caseStudy.title} case study preview`}
                        className="rounded-2xl shadow-2xl w-full h-auto group-hover:scale-105 transition-transform duration-300"
                      />
                      {caseStudy.videoUrl && (
                        <div className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-16 h-16 text-primary" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Cases Grid */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            <h2 className="font-space-grotesk font-bold text-4xl text-center mb-16">
              All Case Studies
            </h2>
            
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-surface-100 rounded-2xl overflow-hidden animate-pulse">
                    <div className="h-48 bg-surface-200"></div>
                    <div className="p-6 space-y-4">
                      <div className="h-4 bg-surface-200 rounded"></div>
                      <div className="h-6 bg-surface-200 rounded"></div>
                      <div className="h-16 bg-surface-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {caseStudies?.map((caseStudy) => (
                  <div 
                    key={caseStudy.id}
                    className="bg-surface-100 rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all duration-300 group"
                    data-testid={`case-card-${caseStudy.id}`}
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={caseStudy.image}
                        alt={`${caseStudy.title} preview`}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {caseStudy.videoUrl && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-12 h-12 text-primary" />
                        </div>
                      )}
                      <Badge className="absolute top-4 left-4 bg-primary/10 text-primary">
                        {caseStudy.category}
                      </Badge>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="font-space-grotesk font-bold text-xl mb-2">{caseStudy.title}</h3>
                      <p className="text-text-secondary text-sm mb-4">{caseStudy.client}</p>
                      <p className="text-text-secondary leading-relaxed mb-6 line-clamp-3">
                        {caseStudy.description}
                      </p>
                      
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {caseStudy.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="outline" className="border-white/20 text-text-secondary text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <Button 
                          variant="outline" 
                          className="w-full border-primary/20 text-primary hover:bg-primary/10 rounded-xl"
                          data-testid={`button-view-case-${caseStudy.id}`}
                        >
                          View Case Study
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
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
              Ready to Be Our Next Success Story?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
              Let's create a custom strategy that delivers the same impressive results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" data-testid="link-contact-cta">
                <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
                  Start Your Project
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

export default Portfolio;
