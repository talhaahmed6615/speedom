import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Zap, ChevronDown, Share2, Video, Target, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Header = () => {
  const [location] = useLocation();
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const services = [
    {
      name: "Social Media Management",
      description: "Strategy & Management",
      icon: Share2,
      href: "/services/social-media-management"
    },
    {
      name: "Content Production",
      description: "Video & Creative",
      icon: Video,
      href: "/services/content-production"
    },
    {
      name: "Paid Advertising",
      description: "UGC & Campaigns",
      icon: Target,
      href: "/services/paid-ads"
    },
    {
      name: "Web Development",
      description: "Next.js & CRO",
      icon: Code,
      href: "/services/web-development"
    }
  ];

  const isActive = (path: string) => {
    if (path === "/") return location === "/";
    return location.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-white/10">
      <div className="container-speedom">
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" data-testid="link-home">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-space-grotesk font-bold text-xl text-text-primary">
                Speedom Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Services Dropdown */}
            <div className="relative group"
                 onMouseEnter={() => setIsServicesOpen(true)}
                 onMouseLeave={() => setIsServicesOpen(false)}>
              <button 
                className={`flex items-center space-x-1 transition-colors ${
                  isActive('/services') ? 'text-primary' : 'text-text-secondary hover:text-primary'
                }`}
                data-testid="button-services-dropdown"
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {/* Mega Dropdown */}
              <div className={`absolute top-full left-0 mt-2 w-96 glass-effect rounded-2xl p-6 transition-all duration-300 ${
                isServicesOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
              }`}>
                <div className="grid grid-cols-2 gap-4">
                  {services.map((service) => {
                    const IconComponent = service.icon;
                    return (
                      <Link 
                        key={service.href}
                        href={service.href} 
                        className="p-3 rounded-xl hover:bg-white/5 transition-colors"
                        data-testid={`link-service-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <div className="flex items-center space-x-3">
                          <IconComponent className="w-5 h-5 text-primary" />
                          <div>
                            <div className="font-medium text-sm">{service.name}</div>
                            <div className="text-xs text-text-secondary">{service.description}</div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <Link 
              href="/portfolio" 
              className={`transition-colors ${
                isActive('/portfolio') ? 'text-primary' : 'text-text-secondary hover:text-primary'
              }`}
              data-testid="link-portfolio"
            >
              Portfolio
            </Link>
            <Link 
              href="/pricing" 
              className={`transition-colors ${
                isActive('/pricing') ? 'text-primary' : 'text-text-secondary hover:text-primary'
              }`}
              data-testid="link-pricing"
            >
              Pricing
            </Link>
            <Link 
              href="/blog" 
              className={`transition-colors ${
                isActive('/blog') ? 'text-primary' : 'text-text-secondary hover:text-primary'
              }`}
              data-testid="link-blog"
            >
              Blog
            </Link>
            <Link 
              href="/about" 
              className={`transition-colors ${
                isActive('/about') ? 'text-primary' : 'text-text-secondary hover:text-primary'
              }`}
              data-testid="link-about"
            >
              About
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <Link 
              href="/login" 
              className={`transition-colors ${
                isActive('/login') ? 'text-primary' : 'text-text-secondary hover:text-primary'
              }`}
              data-testid="link-login"
            >
              Login
            </Link>
            <Link href="/register" data-testid="link-register">
              <Button 
                variant="outline" 
                className="border-white/20 text-text-primary hover:bg-white/5 rounded-xl"
              >
                Register
              </Button>
            </Link>
            <Link href="/contact" data-testid="link-contact">
              <Button 
                className="bg-primary text-black hover:bg-primary/90 font-medium rounded-xl"
              >
                Contact Us
              </Button>
            </Link>
            <a 
              href="https://wa.me/923000000000" 
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="link-whatsapp"
            >
              <Button 
                variant="outline" 
                className="border-white/20 text-text-primary hover:bg-white/5 rounded-xl"
              >
                WhatsApp
              </Button>
            </a>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-surface-200 border-white/10">
                <div className="flex flex-col space-y-6 mt-8">
                  <Link 
                    href="/services" 
                    className="text-lg font-medium text-text-primary hover:text-primary transition-colors"
                    data-testid="mobile-link-services"
                  >
                    Services
                  </Link>
                  <Link 
                    href="/portfolio" 
                    className="text-lg font-medium text-text-primary hover:text-primary transition-colors"
                    data-testid="mobile-link-portfolio"
                  >
                    Portfolio
                  </Link>
                  <Link 
                    href="/pricing" 
                    className="text-lg font-medium text-text-primary hover:text-primary transition-colors"
                    data-testid="mobile-link-pricing"
                  >
                    Pricing
                  </Link>
                  <Link 
                    href="/blog" 
                    className="text-lg font-medium text-text-primary hover:text-primary transition-colors"
                    data-testid="mobile-link-blog"
                  >
                    Blog
                  </Link>
                  <Link 
                    href="/about" 
                    className="text-lg font-medium text-text-primary hover:text-primary transition-colors"
                    data-testid="mobile-link-about"
                  >
                    About
                  </Link>
                  <Link 
                    href="/login" 
                    className="text-lg font-medium text-text-primary hover:text-primary transition-colors"
                    data-testid="mobile-link-login"
                  >
                    Login
                  </Link>
                  <Link 
                    href="/register" 
                    className="text-lg font-medium text-text-primary hover:text-primary transition-colors"
                    data-testid="mobile-link-register"
                  >
                    Register
                  </Link>
                  <div className="pt-6 border-t border-white/10">
                    <Link href="/contact" className="block" data-testid="mobile-link-contact">
                      <Button className="w-full bg-primary text-black hover:bg-primary/90 mb-3">
                        Contact Us
                      </Button>
                    </Link>
                    <a 
                      href="https://wa.me/923000000000" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block"
                      data-testid="mobile-link-whatsapp"
                    >
                      <Button variant="outline" className="w-full border-white/20 text-text-primary">
                        WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
