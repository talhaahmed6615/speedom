import { BarChart3, Target, Zap, Check } from "lucide-react";

const WhySpeedom = () => {
  const features = [
    {
      icon: BarChart3,
      title: "Data-Driven Strategy",
      description: "Every piece of content is backed by analytics and optimized for your specific audience and platform algorithms.",
      benefits: [
        "Platform-specific optimization",
        "Audience behavior analysis",
        "Performance tracking & reporting"
      ]
    },
    {
      icon: Target,
      title: "Conversion-Focused Creative",
      description: "Beautiful content that actually drives business results, not just vanity metrics.",
      benefits: [
        "Sales-optimized storytelling",
        "Clear call-to-action integration",
        "Funnel-aware content design"
      ]
    },
    {
      icon: Zap,
      title: "End-to-End Execution",
      description: "From strategy to publishing to optimization—we handle everything so you can focus on your business.",
      benefits: [
        "Complete content lifecycle",
        "Multi-platform distribution",
        "Ongoing optimization"
      ]
    }
  ];

  return (
    <section className="py-20 bg-surface-200">
      <div className="container-speedom">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-4xl lg:text-5xl mb-6">
            Why Choose <span className="text-primary">Speedom Studio</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            We don't just create content—we build systems that turn views into revenue
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="bg-surface-100 rounded-2xl p-8 border border-white/10 hover:border-primary/30 transition-colors"
                data-testid={`feature-card-${index}`}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6">
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-space-grotesk font-bold text-2xl mb-4">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-2 text-sm text-text-secondary">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhySpeedom;
