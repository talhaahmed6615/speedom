import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { CheckCircle, AlertCircle } from "lucide-react";

const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  budget: z.string().optional(),
  services: z.array(z.string()).optional(),
  message: z.string().optional(),
  _honey: z.string().optional(), // Honeypot field
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const ContactForm = () => {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      website: "",
      budget: "",
      services: [],
      message: "",
      _honey: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      setIsSubmitted(true);
      form.reset();
      toast({
        title: "Message sent successfully!",
        description: data.message,
        className: "bg-success/10 border-success/20 text-success",
      });
    },
    onError: (error: any) => {
      console.error('Contact form error:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly via WhatsApp.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  const services = [
    { id: "social-media", label: "Social Media Management" },
    { id: "content-production", label: "Content Production" },
    { id: "paid-ads", label: "Paid Advertising" },
    { id: "web-development", label: "Web Development" },
  ];

  if (isSubmitted) {
    return (
      <div className="bg-success/10 border border-success/20 rounded-2xl p-8 text-center" data-testid="contact-success">
        <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
        <h3 className="font-space-grotesk font-bold text-xl mb-2 text-success">Message Sent Successfully!</h3>
        <p className="text-text-secondary mb-6">
          Thank you for your interest in Speedom Studio. We'll get back to you within 24 hours.
        </p>
        <Button 
          onClick={() => setIsSubmitted(false)}
          variant="outline"
          className="border-success/20 text-success hover:bg-success/5"
          data-testid="button-send-another"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-text-primary">Full Name</FormLabel>
                  <FormControl>
                    <Input 
                      {...field} 
                      className="bg-surface-200 border-white/10 text-text-primary placeholder:text-text-secondary focus:border-primary rounded-xl"
                      data-testid="input-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-text-primary">Email Address</FormLabel>
                  <FormControl>
                    <Input 
                      type="email"
                      {...field} 
                      className="bg-surface-200 border-white/10 text-text-primary placeholder:text-text-secondary focus:border-primary rounded-xl"
                      data-testid="input-email"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-text-primary">Company Name</FormLabel>
                  <FormControl>
                    <Input 
                      {...field} 
                      className="bg-surface-200 border-white/10 text-text-primary placeholder:text-text-secondary focus:border-primary rounded-xl"
                      data-testid="input-company"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-text-primary">Website (Optional)</FormLabel>
                  <FormControl>
                    <Input 
                      type="url"
                      {...field} 
                      placeholder="https://"
                      className="bg-surface-200 border-white/10 text-text-primary placeholder:text-text-secondary focus:border-primary rounded-xl"
                      data-testid="input-website"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="budget"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-text-primary">Monthly Budget Range</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger 
                      className="bg-surface-200 border-white/10 text-text-primary focus:border-primary rounded-xl"
                      data-testid="select-budget"
                    >
                      <SelectValue placeholder="Select your budget range" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="$2000-$5000">$2,000 - $5,000</SelectItem>
                    <SelectItem value="$5000-$10000">$5,000 - $10,000</SelectItem>
                    <SelectItem value="$10000-$25000">$10,000 - $25,000</SelectItem>
                    <SelectItem value="$25000+">$25,000+</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="services"
            render={() => (
              <FormItem>
                <FormLabel className="text-text-primary mb-4 block">Services Interested In</FormLabel>
                <div className="grid md:grid-cols-2 gap-3">
                  {services.map((service) => (
                    <FormField
                      key={service.id}
                      control={form.control}
                      name="services"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(service.id)}
                              onCheckedChange={(checked) => {
                                const updatedValue = checked
                                  ? [...(field.value || []), service.id]
                                  : (field.value || []).filter((value) => value !== service.id);
                                field.onChange(updatedValue);
                              }}
                              className="border-white/20"
                              data-testid={`checkbox-${service.id}`}
                            />
                          </FormControl>
                          <FormLabel className="text-text-secondary cursor-pointer">
                            {service.label}
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-text-primary">Tell us about your project</FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    rows={4}
                    placeholder="What are your goals? What challenges are you facing? The more details, the better we can help."
                    className="bg-surface-200 border-white/10 text-text-primary placeholder:text-text-secondary focus:border-primary rounded-xl resize-none"
                    data-testid="textarea-message"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Honeypot field for spam protection */}
          <FormField
            control={form.control}
            name="_honey"
            render={({ field }) => (
              <Input {...field} className="hidden" tabIndex={-1} />
            )}
          />

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              type="submit"
              disabled={contactMutation.isPending}
              className="flex-1 bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              data-testid="button-submit-contact"
            >
              {contactMutation.isPending ? "Sending..." : "Send Message"}
            </Button>
            
            <a 
              href="https://wa.me/923000000000" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1"
              data-testid="link-whatsapp-contact"
            >
              <Button 
                type="button"
                variant="outline"
                className="w-full border-2 border-white/20 text-text-primary px-8 py-4 rounded-2xl font-medium text-lg hover:bg-white/5 transition-all transform hover:scale-105"
              >
                WhatsApp Us
              </Button>
            </a>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default ContactForm;
