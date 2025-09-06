import { Link } from "wouter";
import { TrendingUp, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="geometric-bg min-h-screen flex items-center relative overflow-hidden">
      <div className="container-speedom py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <h1 className="font-space-grotesk font-bold text-5xl lg:text-7xl leading-tight">
                Create Once.<br/>
                <span className="text-gradient">
                  Dominate
                </span> Everywhere.
              </h1>
              <p className="text-xl text-text-secondary leading-relaxed max-w-lg">
                We plan, produce, and distribute high-performing content across YouTube, TikTok, Instagram, and Facebook—plus lightning-fast websites that convert.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleScrollToContact}
                className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105"
                data-testid="button-contact-scroll"
              >
                Contact Us
              </Button>
              <a 
                href="https://wa.me/923000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="button-whatsapp-hero"
              >
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-white/20 text-text-primary px-8 py-4 rounded-2xl font-medium text-lg hover:bg-white/5 transition-all transform hover:scale-105"
                >
                  WhatsApp Us
                </Button>
              </a>
            </div>
            
            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div className="text-center">
                <div className="font-space-grotesk font-bold text-2xl text-primary" data-testid="stat-views">683M+</div>
                <div className="text-sm text-text-secondary">Views Generated</div>
              </div>
              <div className="text-center">
                <div className="font-space-grotesk font-bold text-2xl text-primary" data-testid="stat-calls">34</div>
                <div className="text-sm text-text-secondary">Calls from One Video</div>
              </div>
              <div className="text-center">
                <div className="font-space-grotesk font-bold text-2xl text-primary" data-testid="stat-revenue">$3.4M+</div>
                <div className="text-sm text-text-secondary">Tracked Revenue</div>
              </div>
            </div>
          </div>
          
          {/* Hero Visual */}
          <div className="relative animate-slide-up">
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Professional content creation team collaborating in modern office environment" 
              className="rounded-2xl shadow-2xl w-full h-auto animate-float"
              data-testid="img-hero-team"
            />
            
            {/* Floating Cards */}
            <div 
              className="absolute -top-4 -right-4 bg-surface-200 rounded-2xl p-4 glass-effect animate-float" 
              style={{animationDelay: '1s'}}
              data-testid="card-engagement"
            >
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-6 h-6 text-success" />
                <div>
                  <div className="font-bold text-success">+247%</div>
                  <div className="text-xs text-text-secondary">Engagement</div>
                </div>
              </div>
            </div>
            
            <div 
              className="absolute -bottom-4 -left-4 bg-surface-200 rounded-2xl p-4 glass-effect animate-float" 
              style={{animationDelay: '2s'}}
              data-testid="card-views"
            >
              <div className="flex items-center space-x-3">
                <PlayCircle className="w-6 h-6 text-primary" />
                <div>
                  <div className="font-bold text-primary">2.3M</div>
                  <div className="text-xs text-text-secondary">Views</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
