const Roadmap = () => {
  const steps = [
    {
      number: 1,
      title: "Discovery Call",
      description: "We analyze your brand, audience, and goals to create a custom content strategy that actually works."
    },
    {
      number: 2,
      title: "Slack & ClickUp Setup",
      description: "Get added to our workflow system for real-time updates and seamless collaboration."
    },
    {
      number: 3,
      title: "Content Planning",
      description: "Detailed content calendar with hooks, scripts, and posting schedule across all platforms."
    },
    {
      number: 4,
      title: "Creative Approval",
      description: "Review and approve all content before it goes live. Your brand, your standards."
    },
    {
      number: 5,
      title: "First Batch Live",
      description: "Watch your content go viral as we publish your first batch across all platforms."
    },
    {
      number: 6,
      title: "Continuous Optimization",
      description: "Daily monitoring and optimization to maximize reach, engagement, and conversions."
    }
  ];

  return (
    <section className="py-20 bg-surface-100">
      <div className="container-speedom">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-4xl lg:text-5xl mb-6">
            Your Journey to <span className="text-primary">Content Dominance</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Here's exactly how we transform your brand into a content powerhouse
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative" data-testid={`roadmap-step-${step.number}`}>
              <div className="bg-surface-200 rounded-2xl p-8 border border-white/10">
                <div className="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center font-bold text-xl mb-4">
                  {step.number}
                </div>
                <h3 className="font-space-grotesk font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-text-secondary">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
