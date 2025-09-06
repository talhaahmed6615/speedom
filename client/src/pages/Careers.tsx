import { Mail, MapPin, Clock, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const Careers = () => {
  useEffect(() => {
    document.title = "Careers — Speedom Studio";
  }, []);

  const positions = [
    {
      id: "video-editor",
      title: "Senior Video Editor",
      type: "Full-time",
      location: "Lahore / Remote",
      description: "Lead our video production team and create viral content across all platforms. Must have experience with short-form content optimization.",
      requirements: [
        "3+ years of professional video editing experience",
        "Expert in Adobe Premiere Pro, After Effects, and DaVinci Resolve",
        "Experience with social media content and platform-specific optimization",
        "Strong understanding of viral content trends and formats",
        "Portfolio showcasing social media content with proven engagement"
      ],
      email: "careers+editor@speedomstudio.com"
    },
    {
      id: "content-strategist",
      title: "Content Strategist",
      type: "Full-time",
      location: "Lahore / Remote",
      description: "Develop data-driven content strategies that convert viewers into customers. You'll work directly with clients to understand their goals and create winning strategies.",
      requirements: [
        "2+ years in content strategy or social media marketing",
        "Strong analytical skills and experience with social media analytics",
        "Understanding of sales funnels and conversion optimization",
        "Excellent communication and client management skills",
        "Experience with content planning and editorial calendars"
      ],
      email: "careers+strategy@speedomstudio.com"
    },
    {
      id: "account-manager",
      title: "Account Manager",
      type: "Full-time",
      location: "Lahore / Remote",
      description: "Manage client relationships and ensure project success. You'll be the primary point of contact for our growing client base.",
      requirements: [
        "2+ years in account management or client services",
        "Strong project management and organizational skills",
        "Experience with creative agencies or marketing services",
        "Excellent written and verbal communication",
        "Familiarity with project management tools (ClickUp, Slack, etc.)"
      ],
      email: "careers+am@speedomstudio.com"
    }
  ];

  const benefits = [
    {
      title: "Competitive Salary",
      description: "Above-market compensation with performance bonuses and annual reviews"
    },
    {
      title: "Flexible Work",
      description: "Work from our Lahore office or remotely. We care about results, not hours"
    },
    {
      title: "Learning Budget",
      description: "Annual budget for courses, conferences, and professional development"
    },
    {
      title: "Creative Freedom",
      description: "Work with cutting-edge tools and have the freedom to experiment with new ideas"
    },
    {
      title: "Team Trips",
      description: "Annual team retreats and quarterly team building activities"
    },
    {
      title: "Health Coverage",
      description: "Comprehensive health insurance for you and your family"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="geometric-bg py-20">
          <div className="container-speedom">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="font-space-grotesk font-bold text-5xl lg:text-7xl mb-6">
                Join the <span className="text-gradient">Dream Team</span>
              </h1>
              <p className="text-xl text-text-secondary leading-relaxed">
                We're building the future of content marketing. Join a team that's passionate about creating content that doesn't just look good—content that drives real business results.
              </p>
            </div>
          </div>
        </section>

        {/* Culture Section */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-space-grotesk font-bold text-4xl mb-6">
                  Why Work at Speedom?
                </h2>
                <div className="space-y-6 text-text-secondary leading-relaxed">
                  <p>
                    We're not just another agency. We're a team of creators, strategists, and builders who believe that great content can change businesses and lives.
                  </p>
                  <p>
                    At Speedom, you'll work with some of the most innovative brands and creators, using cutting-edge tools and strategies that are shaping the future of digital marketing.
                  </p>
                  <p>
                    We value speed, clarity, and ownership. We move fast, communicate clearly, and take full responsibility for our clients' success.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Speedom Studio team working together"
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom">
            <h2 className="font-space-grotesk font-bold text-4xl text-center mb-16">
              Benefits & Perks
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="bg-surface-200 rounded-2xl p-6 border border-white/10 text-center"
                  data-testid={`benefit-${index}`}
                >
                  <h3 className="font-space-grotesk font-bold text-xl mb-3">{benefit.title}</h3>
                  <p className="text-text-secondary leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            <h2 className="font-space-grotesk font-bold text-4xl text-center mb-16">
              Open Positions
            </h2>
            
            <div className="space-y-8 max-w-4xl mx-auto">
              {positions.map((position) => (
                <div 
                  key={position.id}
                  className="bg-surface-100 rounded-2xl p-8 border border-white/10 hover:border-primary/30 transition-colors"
                  data-testid={`position-${position.id}`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div>
                      <h3 className="font-space-grotesk font-bold text-2xl mb-2">{position.title}</h3>
                      <div className="flex items-center space-x-4 text-text-secondary">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{position.type}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{position.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <a 
                      href={`mailto:${position.email}?subject=Application for ${position.title}`}
                      data-testid={`button-apply-${position.id}`}
                    >
                      <Button className="bg-primary text-black px-6 py-3 rounded-xl hover:bg-primary/90 transition-all transform hover:scale-105">
                        <Mail className="w-4 h-4 mr-2" />
                        Apply Now
                      </Button>
                    </a>
                  </div>
                  
                  <p className="text-text-secondary leading-relaxed mb-6">
                    {position.description}
                  </p>
                  
                  <div>
                    <h4 className="font-space-grotesk font-bold text-lg mb-4">Requirements:</h4>
                    <ul className="space-y-2">
                      {position.requirements.map((requirement, index) => (
                        <li key={index} className="flex items-start space-x-3 text-text-secondary">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2.5 flex-shrink-0"></div>
                          <span>{requirement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom">
            <h2 className="font-space-grotesk font-bold text-4xl text-center mb-16">
              Application Process
            </h2>
            
            <div className="grid lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  1
                </div>
                <h3 className="font-space-grotesk font-bold text-lg mb-2">Apply</h3>
                <p className="text-text-secondary text-sm">
                  Send us your resume and portfolio via email
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  2
                </div>
                <h3 className="font-space-grotesk font-bold text-lg mb-2">Review</h3>
                <p className="text-text-secondary text-sm">
                  We'll review your application within 48 hours
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  3
                </div>
                <h3 className="font-space-grotesk font-bold text-lg mb-2">Interview</h3>
                <p className="text-text-secondary text-sm">
                  Video call to discuss your experience and fit
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  4
                </div>
                <h3 className="font-space-grotesk font-bold text-lg mb-2">Welcome</h3>
                <p className="text-text-secondary text-sm">
                  Join the team and start creating amazing content
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom text-center">
            <h2 className="font-space-grotesk font-bold text-4xl mb-6">
              Don't See Your Role?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
              We're always looking for talented people to join our team. If you think you'd be a great fit, we'd love to hear from you.
            </p>
            <a 
              href="mailto:careers@speedomstudio.com?subject=General Application"
              data-testid="button-general-application"
            >
              <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
                <Mail className="w-5 h-5 mr-2" />
                Send General Application
              </Button>
            </a>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Careers;
