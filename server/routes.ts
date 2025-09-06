import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema, insertNewsletterSubscriptionSchema } from "@shared/schema";
import { z } from "zod";

// Import JSON data
import servicesData from "../client/src/data/services.json";
import teamData from "../client/src/data/team.json";
import testimonialsData from "../client/src/data/testimonials.json";
import caseStudiesData from "../client/src/data/case-studies.json";
import blogPostsData from "../client/src/data/blog-posts.json";
import faqsData from "../client/src/data/faqs.json";
import shortsData from "../client/src/data/shorts.json";
import plansData from "../client/src/data/plans.json";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Data API endpoints
  app.get("/api/services", (req: Request, res: Response) => {
    res.json(servicesData);
  });

  app.get("/api/team", (req: Request, res: Response) => {
    res.json(teamData);
  });

  app.get("/api/testimonials", (req: Request, res: Response) => {
    res.json(testimonialsData);
  });

  app.get("/api/case-studies", (req: Request, res: Response) => {
    res.json(caseStudiesData);
  });

  app.get("/api/blog-posts", (req: Request, res: Response) => {
    res.json(blogPostsData);
  });

  app.get("/api/faqs", (req: Request, res: Response) => {
    res.json(faqsData);
  });

  app.get("/api/shorts", (req: Request, res: Response) => {
    res.json(shortsData);
  });

  app.get("/api/plans", (req: Request, res: Response) => {
    res.json(plansData);
  });

  // Contact form submission
  app.post("/api/contact", async (req: Request, res: Response) => {
    try {
      // Validate request body
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      
      // Check honeypot field
      if (req.body._honey) {
        return res.status(400).json({ message: "Invalid submission" });
      }

      // Try Formspree first if configured
      const formspreeId = process.env.FORMSPREE_ID;
      if (formspreeId) {
        try {
          const formspreeResponse = await fetch(`https://formspree.io/f/${formspreeId}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(validatedData),
          });

          if (formspreeResponse.ok) {
            // Also store in our database
            await storage.createContactSubmission(validatedData);
            return res.json({ 
              success: true, 
              message: "Thank you! Your message has been sent successfully. We'll get back to you within 24 hours." 
            });
          }
        } catch (formspreeError) {
          console.error('Formspree error:', formspreeError);
          // Fall through to storage-only handling
        }
      }

      // Fallback: store in our database only
      await storage.createContactSubmission(validatedData);
      
      // If SMTP is configured, could send email here
      // For now, just log the submission
      console.log('New contact submission:', validatedData);

      res.json({ 
        success: true, 
        message: "Thank you! Your message has been received. We'll get back to you within 24 hours." 
      });

    } catch (error) {
      console.error('Contact submission error:', error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false,
          message: "Please check your form data and try again.", 
          errors: error.errors 
        });
      }

      res.status(500).json({ 
        success: false,
        message: "There was an error processing your request. Please try again or contact us directly via WhatsApp." 
      });
    }
  });

  // Newsletter subscription
  app.post("/api/newsletter", async (req: Request, res: Response) => {
    try {
      const validatedData = insertNewsletterSubscriptionSchema.parse(req.body);
      
      // Check if email already exists
      const existingSubscriptions = await storage.getNewsletterSubscriptions();
      const existingSubscription = existingSubscriptions.find(sub => sub.email === validatedData.email);
      
      if (existingSubscription) {
        return res.json({ 
          success: true, 
          message: "You're already subscribed to our newsletter!" 
        });
      }

      await storage.createNewsletterSubscription(validatedData);
      
      res.json({ 
        success: true, 
        message: "Thank you for subscribing! Check your email for our latest resources." 
      });

    } catch (error) {
      console.error('Newsletter subscription error:', error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false,
          message: "Please enter a valid email address.", 
          errors: error.errors 
        });
      }

      res.status(500).json({ 
        success: false,
        message: "There was an error subscribing you to our newsletter. Please try again." 
      });
    }
  });

  // Get contact submissions (admin endpoint)
  app.get("/api/admin/contacts", async (req: Request, res: Response) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error('Error fetching contact submissions:', error);
      res.status(500).json({ message: "Error fetching submissions" });
    }
  });

  // Get newsletter subscriptions (admin endpoint)
  app.get("/api/admin/newsletter", async (req: Request, res: Response) => {
    try {
      const subscriptions = await storage.getNewsletterSubscriptions();
      res.json(subscriptions);
    } catch (error) {
      console.error('Error fetching newsletter subscriptions:', error);
      res.status(500).json({ message: "Error fetching subscriptions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
