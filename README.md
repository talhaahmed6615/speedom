# Speedom Studio Website

A production-ready website for Speedom Studio - a social media content and web services agency. Built with React, TypeScript, and Tailwind CSS.

## Features

- 🚀 Lightning-fast performance with optimized loading
- 📱 Fully responsive design for all devices
- 🎨 Modern dark theme with neon teal accents
- 📊 Google Analytics 4 integration
- 📧 Contact form with Formspree integration and fallback
- 💬 WhatsApp integration for direct communication
- 🎬 Portfolio showcase with case studies
- 📝 Blog system with full articles
- 🎯 Lead capture with newsletter signup
- 🔍 SEO optimized with proper meta tags

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Routing**: Wouter
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **API**: Express.js backend
- **Storage**: In-memory storage (development)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or download the source code
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables (see Environment Variables section)

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5000](http://localhost:5000) in your browser

## Environment Variables

Add these environment variables to your Replit Secrets or `.env` file:

### Required for Analytics
- `VITE_GA_MEASUREMENT_ID` - Your Google Analytics 4 Measurement ID (starts with "G-")

### Optional for Contact Form
- `FORMSPREE_ID` - Your Formspree form ID for contact form submissions

### Optional for Enhanced Features
- `NEXT_PUBLIC_META_PIXEL` - Meta (Facebook) Pixel ID for advertising

## Content Management

### Editing Content

All content is stored in JSON files in `client/src/data/`. You can edit these files to update:

- **Services**: `services.json` - Add/edit service offerings
- **Team**: `team.json` - Update team member information
- **Testimonials**: `testimonials.json` - Add customer reviews
- **Case Studies**: `case-studies.json` - Showcase portfolio work
- **Blog Posts**: `blog-posts.json` - Add new blog articles
- **FAQs**: `faqs.json` - Update frequently asked questions
- **Video Content**: `shorts.json` - Update video gallery
- **Pricing Plans**: `plans.json` - Modify pricing tier information

### Adding New Blog Posts

To add a new blog post:

1. Add an entry to `client/src/data/blog-posts.json`
2. Include all required fields:
   ```json
   {
     "id": "unique-slug",
     "title": "Your Article Title",
     "slug": "url-friendly-slug",
     "excerpt": "Brief description...",
     "content": "Full HTML content...",
     "author": "Author Name",
     "publishedAt": "2024-01-01T00:00:00Z",
     "readTime": 10,
     "category": "Category Name",
     "tags": ["tag1", "tag2"],
     "image": "https://image-url.jpg",
     "featured": false
   }
   ```

### Updating Images

Replace image URLs in the JSON files with your own hosted images. Recommended image sizes:

- **Hero images**: 1200x600px
- **Blog featured images**: 800x600px
- **Team avatars**: 150x150px
- **Video thumbnails**: 400x711px (9:16 aspect ratio)
- **Case study images**: 800x600px

## Deployment

### Replit Deployment

This app is optimized for Replit deployment:

1. Import the project into Replit
2. Add environment variables in the Secrets tab
3. Click "Run" to start the application
4. Your app will be available at your Replit URL

### Other Platforms

For deployment on other platforms:

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

## Customization

### Colors and Branding

Update brand colors in `client/src/index.css`:

```css
:root {
  --primary: hsl(188, 100%, 50%); /* #00E5FF - Neon Teal */
  --accent: hsl(349, 100%, 50%); /* #FF0033 - Performance Red */
  --success: hsl(142, 76%, 47%); /* #22C55E - Success Green */
  /* ... other colors */
}
