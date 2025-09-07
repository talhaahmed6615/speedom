import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Download, CheckCircle, FileText, Calendar, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useEffect } from "react";
import { Link } from "wouter";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  source: z.string().default("resources"),
});

type NewsletterData = z.infer<typeof newsletterSchema>;

const Resources = () => {
  const { toast } = useToast();
  const [downloadedResources, setDownloadedResources] = useState<string[]>([]);
  
  const form = useForm<NewsletterData>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
      source: "resources",
    },
  });

  useEffect(() => {
    document.title = "Free Resources — Speedom Studio";
  }, []);

  const newsletterMutation = useMutation({
    mutationFn: async (data: NewsletterData) => {
      const response = await apiRequest("POST", "/api/newsletter", data);
      return response.json();
    },
    onSuccess: (data) => {
      form.reset();
      toast({
        title: "Subscribed successfully!",
        description: data.message,
        className: "bg-success/10 border-success/20 text-success",
      });
    },
    onError: (error: any) => {
      console.error('Newsletter subscription error:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: NewsletterData) => {
    newsletterMutation.mutate(data);
  };

  const resources = [
    {
      id: "content-calendar",
      title: "90-Day Content Calendar Template",
      description: "A comprehensive Google Sheets template with content ideas, posting schedules, and performance tracking for all major platforms.",
      type: "Google Sheets",
      downloadUrl: "#",
      preview: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
    },
    {
      id: "hook-ideas",
      title: "100 Viral Hook Ideas",
      description: "Proven hooks and opening lines that stop the scroll and boost engagement across TikTok, Instagram, and YouTube.",
      type: "PDF",
      downloadUrl: "#",
      preview: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
    },
    {
      id: "shorts-checklist",
      title: "Shorts Optimization Checklist",
      description: "Step-by-step checklist to ensure every short-form video is optimized for maximum reach and engagement.",
      type: "PDF",
      downloadUrl: "#",
      preview: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
    }
  ];

  const handleDownload = (resourceId: string, resourceTitle: string) => {
    // Add to downloaded list
    setDownloadedResources(prev => [...prev, resourceId]);
    
    // Track download event
    toast({
      title: "Download started!",
      description: `${resourceTitle} is being downloaded.`,
      className: "bg-primary/10 border-primary/20 text-primary",
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="geometric-bg py-20">
          <div className="container-speedom">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="font-space-grotesk font-bold text-5xl lg:text-7xl mb-6">
                Free <span className="text-gradient">Resources</span> That Convert
              </h1>
              <p className="text-xl text-text-secondary leading-relaxed">
                Proven templates, checklists, and guides used by our clients to generate millions of views and thousands of leads. Download them free and start dominating your industry.
              </p>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-surface-200">
          <div className="container-speedom">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-space-grotesk font-bold text-3xl mb-6">
                Get Instant Access to All Resources
              </h2>
              <p className="text-text-secondary mb-8">
                Join 5,000+ content creators and business owners who get our latest strategies, templates, and case studies delivered to their inbox.
              </p>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input 
                            {...field} 
                            type="email"
                            placeholder="Enter your email address"
                            className="bg-surface-100 border-white/10 text-text-primary placeholder:text-text-secondary focus:border-primary rounded-xl"
                            data-testid="input-newsletter-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    disabled={newsletterMutation.isPending}
                    className="bg-primary text-black px-8 py-2 rounded-xl font-medium hover:bg-primary/90 transition-all transform hover:scale-105 disabled:opacity-50"
                    data-testid="button-subscribe"
                  >
                    {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </section>

        {/* Resources Grid */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom">
            <div className="text-center mb-16">
              <h2 className="font-space-grotesk font-bold text-4xl mb-6">
                Download These Game-Changing Resources
              </h2>
              <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                Each resource is battle-tested with our clients and designed to deliver immediate results for your content strategy.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {resources.map((resource) => (
                <div 
                  key={resource.id}
                  className="bg-surface-200 rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all duration-300 group"
                  data-testid={`resource-card-${resource.id}`}
                >
                  <div className="relative overflow-hidden">
                    <img 
                      src={resource.preview}
                      alt={`${resource.title} preview`}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-primary/10 backdrop-blur-sm text-primary px-3 py-1 rounded-lg text-sm font-medium">
                      {resource.type}
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <h3 className="font-space-grotesk font-bold text-xl mb-4">{resource.title}</h3>
                    <p className="text-text-secondary leading-relaxed mb-6">
                      {resource.description}
                    </p>
                    
                    <Button
                      onClick={() => handleDownload(resource.id, resource.title)}
                      disabled={downloadedResources.includes(resource.id)}
                      className={`w-full py-3 rounded-xl font-medium transition-all transform hover:scale-105 ${
                        downloadedResources.includes(resource.id)
                          ? 'bg-success text-white'
                          : 'bg-primary text-black hover:bg-primary/90'
                      }`}
                      data-testid={`button-download-${resource.id}`}
                    >
                      {downloadedResources.includes(resource.id) ? (
                        <>
                          <CheckCircle className="w-5 h-5 mr-2" />
                          Downloaded
                        </>
                      ) : (
                        <>
                          <Download className="w-5 h-5 mr-2" />
                          Download Free
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why These Resources Work */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            <div className="text-center mb-16">
              <h2 className="font-space-grotesk font-bold text-4xl mb-6">
                Why These Resources Actually Work
              </h2>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-space-grotesk font-bold text-xl mb-4">Battle-Tested</h3>
                <p className="text-text-secondary leading-relaxed">
                  Every template and checklist has been used with real clients to generate millions of views and thousands of leads.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-space-grotesk font-bold text-xl mb-4">Ready to Use</h3>
                <p className="text-text-secondary leading-relaxed">
                  No complex setup or learning curve. Download, customize with your brand, and start seeing results immediately.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-space-grotesk font-bold text-xl mb-4">Proven Results</h3>
                <p className="text-text-secondary leading-relaxed">
                  Used by 5,000+ content creators and businesses to systematize their content and scale their reach.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom text-center">
            <h2 className="font-space-grotesk font-bold text-4xl mb-6">
              Need Custom Content Strategy?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
              These resources are just the beginning. Want a custom content strategy designed specifically for your business? Let's talk.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" data-testid="link-contact-resources">
                <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
                  Get Custom Strategy
                </Button>
              </Link>
              <a 
                href="https://wa.me/923000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="link-whatsapp-resources"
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

export default Resources;
