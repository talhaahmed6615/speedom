import { Link } from "wouter";
import { Zap, Instagram, Twitter, Linkedin, Youtube, Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-surface-200 py-16 border-t border-white/10">
      <div className="container-speedom">
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-space-grotesk font-bold text-xl text-text-primary">Speedom Studio</span>
            </div>
            <p className="text-text-secondary mb-6 leading-relaxed">
              We fuel creators and brands with systems that turn content into revenue. Based in Lahore, serving clients worldwide.
            </p>
            <div className="flex items-center space-x-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                data-testid="link-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                data-testid="link-youtube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-space-grotesk font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/services/social-media-management" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-social-media"
                >
                  Social Media Management
                </Link>
              </li>
              <li>
                <Link 
                  href="/services/content-production" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-content-production"
                >
                  Content Production
                </Link>
              </li>
              <li>
                <Link 
                  href="/services/paid-ads" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-paid-ads"
                >
                  Paid Advertising
                </Link>
              </li>
              <li>
                <Link 
                  href="/services/web-development" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-web-development"
                >
                  Web Development
                </Link>
              </li>
              <li>
                <Link 
                  href="/services/seo-analytics" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-seo-analytics"
                >
                  SEO & Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-space-grotesk font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/portfolio" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-portfolio"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link 
                  href="/pricing" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-pricing"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-about"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  href="/blog" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-blog"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  href="/resources" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-resources"
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link 
                  href="/careers" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="footer-link-careers"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-space-grotesk font-bold text-lg mb-6">Get In Touch</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary" />
                <a 
                  href="mailto:hello@speedomstudio.com" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="link-email"
                >
                  hello@speedomstudio.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary" />
                <a 
                  href="tel:+923020448732" 
                  className="text-text-secondary hover:text-primary transition-colors"
                  data-testid="link-phone"
                >
                  +92 302 0448732
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-text-secondary">Lahore, Pakistan</span>
              </div>
              <a 
                href="https://wa.me/923000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-success text-white px-4 py-2 rounded-xl hover:bg-success/90 transition-colors"
                data-testid="footer-link-whatsapp"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-text-secondary text-sm">
              © 2024 Speedom Studio. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link 
                href="/privacy-policy" 
                className="text-text-secondary hover:text-primary transition-colors"
                data-testid="footer-link-privacy"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms" 
                className="text-text-secondary hover:text-primary transition-colors"
                data-testid="footer-link-terms"
              >
                Terms of Service
              </Link>
              <Link 
                href="/cookies" 
                className="text-text-secondary hover:text-primary transition-colors"
                data-testid="footer-link-cookies"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
