import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Clock, User, ArrowLeft, Share2, Tag } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const { data: posts } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog-posts'],
  });

  const post = posts?.find(p => p.slug === slug);
  const relatedPosts = posts?.filter(p => p.id !== post?.id && p.category === post?.category).slice(0, 3) || [];

  useEffect(() => {
    if (post) {
      document.title = `${post.title} — Speedom Studio Blog`;
    }
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="py-20">
          <div className="container-speedom text-center">
            <h1 className="font-space-grotesk font-bold text-4xl mb-6">Article Not Found</h1>
            <p className="text-text-secondary mb-8">The article you're looking for doesn't exist.</p>
            <Link href="/blog">
              <Button className="bg-primary text-black px-8 py-4 rounded-2xl">
                Back to Blog
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Article Header */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom">
            <div className="max-w-4xl mx-auto">
              <Link href="/blog" data-testid="link-back-to-blog">
                <Button variant="ghost" className="mb-8 text-text-secondary hover:text-primary">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Blog
                </Button>
              </Link>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4 text-sm text-text-secondary">
                  <Badge className="bg-primary/10 text-primary">
                    {post.category}
                  </Badge>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime} min read</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                </div>
                
                <h1 className="font-space-grotesk font-bold text-4xl lg:text-6xl leading-tight">
                  {post.title}
                </h1>
                
                <p className="text-xl text-text-secondary leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-white/20 text-text-secondary">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="border-white/20 text-text-secondary hover:bg-white/5"
                    data-testid="button-share"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="py-12 bg-surface-200">
          <div className="container-speedom">
            <div className="max-w-4xl mx-auto">
              <img 
                src={post.image}
                alt={post.title}
                className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom">
            <div className="max-w-3xl mx-auto">
              <div 
                className="prose prose-lg prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
                data-testid="article-content"
              />
            </div>
          </div>
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="py-20 bg-surface-200">
            <div className="container-speedom">
              <h2 className="font-space-grotesk font-bold text-4xl text-center mb-16">
                Related Articles
              </h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                {relatedPosts.map((relatedPost) => (
                  <article 
                    key={relatedPost.id}
                    className="bg-surface-100 rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all duration-300 group"
                    data-testid={`related-post-${relatedPost.slug}`}
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center space-x-2 text-sm text-text-secondary mb-3">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(relatedPost.publishedAt).toLocaleDateString()}</span>
                      </div>
                      
                      <h3 className="font-space-grotesk font-bold text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      
                      <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
                        {relatedPost.excerpt}
                      </p>
                      
                      <Link href={`/blog/${relatedPost.slug}`} data-testid={`link-related-${relatedPost.slug}`}>
                        <Button 
                          variant="outline" 
                          className="w-full border-primary/20 text-primary hover:bg-primary/10 rounded-xl"
                        >
                          Read Article
                        </Button>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Newsletter CTA */}
        <section className="py-20 bg-surface-100">
          <div className="container-speedom text-center">
            <h2 className="font-space-grotesk font-bold text-4xl mb-6">
              Want More Content Marketing Insights?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
              Subscribe to our newsletter for the latest strategies, case studies, and tips that drive real results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/resources" data-testid="link-newsletter-cta">
                <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
                  Subscribe Now
                </Button>
              </Link>
              <Link href="/contact" data-testid="link-contact-cta">
                <Button 
                  variant="outline"
                  className="border-2 border-white/20 text-text-primary px-8 py-4 rounded-2xl font-medium text-lg hover:bg-white/5 transition-all transform hover:scale-105"
                >
                  Work With Us
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default BlogPost;
