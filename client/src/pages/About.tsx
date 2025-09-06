import { useQuery } from "@tanstack/react-query";
import { MapPin, Calendar, Users, Zap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin?: string;
  twitter?: string;
}

const About = () => {
  const { data: team, isLoading } = useQuery<TeamMember[]>({
    queryKey: ['/api/team'],
  });

  useEffect(() => {
    document.title = "About Us — Speedom Studio";
  }, []);

  const values = [
    {
      icon: Zap,
      title: "Speed",
      description: "We move fast because opportunities don't wait. From concept to published content in record time without sacrificing quality."
    },
    {
      icon: Users,
      title: "Clarity",
      description: "No jargon, no confusion. We communicate clearly, set realistic expectations, and deliver exactly what we promise."
    },
    {
      icon: MapPin,
      title: "Ownership",
      description: "Your success is our success. We take full ownership of results and work as an extension of your team."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="geometric-bg py-20">
          <div className="container-speedom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="font-space-grotesk font-bold text-5xl lg:text-7xl mb-6">
                  We Fuel <span className="text-gradient">Creators</span> & Brands
                </h1>
                <p className="text-xl text-text-secondary leading-relaxed mb-8">
                  Our mission is simple: fuel creators and brands with systems that turn content into revenue. We believe every business deserves a content strategy that actually works.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact" data-testid="link-contact-about">
                    <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
                      Work With Us
                    </Button>
                  </Link>
                  <Link href="/portfolio" data-testid="link-portfolio-about">
                    <Button 
                      variant="outline"
                      className="border-2 border-white/20 text-text-primary px-8 py-4 rounded-2xl font-medium text-lg hover:bg-white/5 transition-all transform hover:scale-105"
                    >
                      See Our Work
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Speedom Studio team collaborating in modern office"
                  className="rounded-2xl shadow-2xl w-full h-auto animate-float"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div data-testid="stat-founded">
                <Calendar className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-space-grotesk font-bold text-3xl mb-2">2022</div>
                <div className="text-text-secondary">Founded</div>
              </div>
              <div data-testid="stat-clients">
                <Users className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-space-grotesk font-bold text-3xl mb-2">50+</div>
                <div className="text-text-secondary">Happy Clients</div>
              </div>
              <div data-testid="stat-content">
                <Zap className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-space-grotesk font-bold text-3xl mb-2">1000+</div>
                <div className="text-text-secondary">Content Pieces</div>
              </div>
              <div data-testid="stat-views">
                <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-space-grotesk font-bold text-3xl mb-2">683M+</div>
                <div className="text-text-secondary">Total Views</div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom">
            <div className="text-center mb-16">
              <h2 className="font-space-grotesk font-bold text-4xl lg:text-5xl mb-6">
                Our Values Drive Everything
              </h2>
              <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                These aren't just words on a wall. They guide every decision we make and every piece of content we create.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <div 
                    key={index}
                    className="bg-surface-200 rounded-2xl p-8 text-center border border-white/10"
                    data-testid={`value-${index}`}
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-space-grotesk font-bold text-2xl mb-4">{value.title}</h3>
                    <p className="text-text-secondary leading-relaxed">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            <div className="text-center mb-16">
              <h2 className="font-space-grotesk font-bold text-4xl lg:text-5xl mb-6">
                Meet the <span className="text-primary">Dream Team</span>
              </h2>
              <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                The creative minds and strategic thinkers behind every successful campaign. We're more than colleagues—we're content obsessed.
              </p>
            </div>
            
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-surface-100 rounded-2xl p-6 text-center animate-pulse">
                    <div className="w-24 h-24 bg-surface-200 rounded-full mx-auto mb-4"></div>
                    <div className="h-6 bg-surface-200 rounded mb-2"></div>
                    <div className="h-4 bg-surface-200 rounded mb-4"></div>
                    <div className="h-16 bg-surface-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {team?.map((member) => (
                  <div 
                    key={member.id}
                    className="bg-surface-100 rounded-2xl p-6 text-center border border-white/10 hover:border-primary/30 transition-colors"
                    data-testid={`team-member-${member.id}`}
                  >
                    <img 
                      src={member.avatar}
                      alt={`${member.name} - ${member.role}`}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="font-space-grotesk font-bold text-xl mb-2">{member.name}</h3>
                    <p className="text-primary font-medium mb-4">{member.role}</p>
                    <p className="text-text-secondary text-sm leading-relaxed">{member.bio}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-space-grotesk font-bold text-4xl mb-6">
                  How Speedom Studio Started
                </h2>
                <div className="space-y-6 text-text-secondary leading-relaxed">
                  <p>
                    It started with frustration. We saw too many talented creators and innovative businesses struggle with inconsistent content, poor engagement, and websites that looked great but converted terribly.
                  </p>
                  <p>
                    The problem wasn't creativity—it was systems. Most agencies focus on vanity metrics like followers and likes. We focus on what actually matters: revenue, conversions, and sustainable growth.
                  </p>
                  <p>
                    Today, we're proud to be the agency that bridges the gap between creative content and business results. Every video we produce, every website we build, every campaign we run is designed with one goal: turning your audience into paying customers.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Creative workspace with digital content planning"
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom text-center">
            <h2 className="font-space-grotesk font-bold text-4xl mb-6">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
              Let's create content that doesn't just look good—content that drives real business results.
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

export default About;
