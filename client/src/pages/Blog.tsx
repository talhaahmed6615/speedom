import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useEffect } from "react";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  readTime: number;
  category: string;
  tags: string[];
  image: string;
  featured: boolean;
}

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog-posts'],
  });

  useEffect(() => {
    document.title = "Blog — Speedom Studio";
  }, []);

  // Get unique categories
  const categories = posts ? ["all", ...Array.from(new Set(posts.map(post => post.category || "")))] : ["all"];
  
  // Filter posts based on search and category
  const filteredPosts = posts?.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }) || [];

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="geometric-bg py-20">
          <div className="container-speedom">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="font-space-grotesk font-bold text-5xl lg:text-7xl mb-6">
                Content Marketing <span className="text-gradient">Insights</span>
              </h1>
              <p className="text-xl text-text-secondary leading-relaxed">
                Expert strategies, industry insights, and actionable tips to help you dominate social media and grow your business through content.
              </p>
            </div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-12 bg-surface-200">
          <div className="container-speedom">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
                <Input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-surface-100 border-white/10 text-text-primary placeholder:text-text-secondary focus:border-primary rounded-xl"
                  data-testid="input-search"
                />
              </div>
              
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-xl capitalize ${
                      selectedCategory === category
                        ? 'bg-primary text-black'
                        : 'border-white/20 text-text-secondary hover:bg-white/5'
                    }`}
                    data-testid={`filter-${category}`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <section className="py-20 bg-surface-100">
            <div className="container-speedom">
              <h2 className="font-space-grotesk font-bold text-4xl mb-12">
                Featured Articles
              </h2>
              
              <div className="grid lg:grid-cols-2 gap-8">
                {featuredPosts.slice(0, 2).map((post) => (
                  <article 
                    key={post.id}
                    className="bg-surface-200 rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all duration-300 group"
                    data-testid={`featured-post-${post.slug}`}
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={post.image}
                        alt={post.title}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge className="absolute top-4 left-4 bg-primary/10 text-primary">
                        Featured
                      </Badge>
                    </div>
                    
                    <div className="p-8">
                      <div className="flex items-center space-x-4 text-sm text-text-secondary mb-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime} min read</span>
                        </div>
                      </div>
                      
                      <h3 className="font-space-grotesk font-bold text-2xl mb-4 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-text-secondary leading-relaxed mb-6">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {post.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="border-white/20 text-text-secondary text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <Link href={`/blog/${post.slug}`} data-testid={`link-read-${post.slug}`}>
                          <Button variant="ghost" className="text-primary hover:bg-primary/10 p-2">
                            <ArrowRight className="w-5 h-5" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Posts */}
        <section className="py-20 bg-surface-200">
          <div className="container-speedom">
            <h2 className="font-space-grotesk font-bold text-4xl mb-12">
              All Articles
            </h2>
            
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-surface-100 rounded-2xl overflow-hidden animate-pulse">
                    <div className="h-48 bg-surface-200"></div>
                    <div className="p-6 space-y-4">
                      <div className="h-4 bg-surface-200 rounded"></div>
                      <div className="h-6 bg-surface-200 rounded"></div>
                      <div className="h-16 bg-surface-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <h3 className="font-space-grotesk font-bold text-2xl mb-4">No articles found</h3>
                <p className="text-text-secondary mb-8">Try adjusting your search or filter criteria.</p>
                <Button 
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                  }}
                  className="bg-primary text-black px-6 py-3 rounded-xl"
                  data-testid="button-clear-filters"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regularPosts.map((post) => (
                  <article 
                    key={post.id}
                    className="bg-surface-100 rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all duration-300 group"
                    data-testid={`post-card-${post.slug}`}
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={post.image}
                        alt={post.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge className="absolute top-4 left-4 bg-primary/10 text-primary">
                        {post.category}
                      </Badge>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center space-x-4 text-sm text-text-secondary mb-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime} min</span>
                        </div>
                      </div>
                      
                      <h3 className="font-space-grotesk font-bold text-xl mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-text-secondary leading-relaxed mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="border-white/20 text-text-secondary text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <Link href={`/blog/${post.slug}`} data-testid={`link-read-${post.slug}`}>
                          <Button variant="ghost" className="text-primary hover:bg-primary/10 p-2">
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom text-center">
            <h2 className="font-space-grotesk font-bold text-4xl mb-6">
              Never Miss an Insight
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
              Get our latest content marketing strategies, case studies, and industry insights delivered straight to your inbox.
            </p>
            <Link href="/resources" data-testid="link-newsletter">
              <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
                Subscribe to Our Newsletter
              </Button>
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Blog;
