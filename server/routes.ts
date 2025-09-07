import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema, insertNewsletterSubscriptionSchema, insertUserSchema, insertBlogPostSchema } from "@shared/schema";
import { z } from "zod";
import { AuthService, authenticateToken, requireAdmin, optionalAuth, AuthRequest } from "./auth";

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
  
  // Authentication routes
  app.post("/api/auth/register", async (req: Request, res: Response) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
      }
      
      const existingEmail = await storage.getUserByEmail(userData.email);
      if (existingEmail) {
        return res.status(400).json({ error: "Email already exists" });
      }
      
      // Hash password
      const hashedPassword = await AuthService.hashPassword(userData.password);
      
      // Create user
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });
      
      // Generate token
      const token = AuthService.generateToken(user);
      
      res.status(201).json({
        message: "User created successfully",
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid input", details: error.errors });
      }
      console.error("Registration error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
      }
      
      // Find user
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Verify password
      const isValidPassword = await AuthService.comparePassword(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Generate token
      const token = AuthService.generateToken(user);
      
      res.json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const user = await storage.getUserById(req.user!.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      res.json({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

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

  // Blog API endpoints
  app.get("/api/blog", async (req: Request, res: Response) => {
    try {
      const posts = await storage.getPublishedBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog/:slug", async (req: Request, res: Response) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPostBySlug(slug);
      
      if (!post || post.status !== "published") {
        return res.status(404).json({ error: "Blog post not found" });
      }
      
      res.json(post);
    } catch (error) {
      console.error("Error fetching blog post:", error);
      res.status(500).json({ error: "Failed to fetch blog post" });
    }
  });

  // Get contact submissions (admin endpoint)
  app.get("/api/admin/contacts", authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error('Error fetching contact submissions:', error);
      res.status(500).json({ message: "Error fetching submissions" });
    }
  });

  // Get newsletter subscriptions (admin endpoint)
  app.get("/api/admin/newsletter", authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
    try {
      const subscriptions = await storage.getNewsletterSubscriptions();
      res.json(subscriptions);
    } catch (error) {
      console.error('Error fetching newsletter subscriptions:', error);
      res.status(500).json({ message: "Error fetching subscriptions" });
    }
  });

  // Admin blog management endpoints
  app.get("/api/admin/blog", authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error("Error fetching all blog posts:", error);
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  app.post("/api/admin/blog", authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
    try {
      const postData = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(postData);
      res.status(201).json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid input", details: error.errors });
      }
      console.error("Error creating blog post:", error);
      res.status(500).json({ error: "Failed to create blog post" });
    }
  });

  app.put("/api/admin/blog/:id", authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      const postData = insertBlogPostSchema.partial().parse(req.body);
      const post = await storage.updateBlogPost(id, postData);
      
      if (!post) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      
      res.json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid input", details: error.errors });
      }
      console.error("Error updating blog post:", error);
      res.status(500).json({ error: "Failed to update blog post" });
    }
  });

  app.delete("/api/admin/blog/:id", authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteBlogPost(id);
      
      if (!success) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      
      res.json({ message: "Blog post deleted successfully" });
    } catch (error) {
      console.error("Error deleting blog post:", error);
      res.status(500).json({ error: "Failed to delete blog post" });
    }
  });

  // Admin statistics endpoints
  app.get("/api/admin/stats", authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
    try {
      const [users, blogPosts, contactSubmissions, newsletterSubscriptions] = await Promise.all([
        storage.listUsers(),
        storage.getBlogPosts(),
        storage.getContactSubmissions(),
        storage.getNewsletterSubscriptions(),
      ]);
      
      const stats = {
        totalUsers: users.length,
        totalBlogPosts: blogPosts.length,
        publishedBlogPosts: blogPosts.filter(post => post.status === "published").length,
        draftBlogPosts: blogPosts.filter(post => post.status === "draft").length,
        totalContactSubmissions: contactSubmissions.length,
        totalNewsletterSubscriptions: newsletterSubscriptions.length,
        recentContactSubmissions: contactSubmissions
          .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0))
          .slice(0, 5),
        recentBlogPosts: blogPosts
          .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0))
          .slice(0, 5),
      };
      
      res.json(stats);
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ error: "Failed to fetch statistics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
