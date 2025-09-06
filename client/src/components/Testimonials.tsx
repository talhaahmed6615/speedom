import { useQuery } from "@tanstack/react-query";
import { Star } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  title: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

const Testimonials = () => {
  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ['/api/testimonials'],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-surface-200">
        <div className="container-speedom">
          <div className="text-center mb-16">
            <h2 className="font-space-grotesk font-bold text-4xl lg:text-5xl mb-6">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-surface-100 rounded-2xl p-8 border border-white/10 animate-pulse">
                <div className="h-4 bg-surface-200 rounded mb-4"></div>
                <div className="h-16 bg-surface-200 rounded mb-6"></div>
                <div className="h-4 bg-surface-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-surface-200">
      <div className="container-speedom">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-4xl lg:text-5xl mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Real results from real businesses who trusted us with their content strategy
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials?.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-surface-100 rounded-2xl p-8 border border-white/10"
              data-testid={`testimonial-${testimonial.id}`}
            >
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-text-secondary mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center space-x-4">
                <img 
                  src={testimonial.avatar}
                  alt={`${testimonial.name} - ${testimonial.title} at ${testimonial.company}`}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-text-primary">{testimonial.name}</div>
                  <div className="text-sm text-text-secondary">{testimonial.title}, {testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
